import { useState, useEffect } from "react";
import ProductForm from "./components/ProductForm.jsx";
import ProductList from "./components/ProductList.jsx";
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "./api/products.js";

export default function App() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProducts = async () => {
    try {
      setLoading(true);
      const { data } = await fetchProducts();
      setProducts(data);
      setError("");
    } catch (err) {
      setError("Impossible de charger les produits. Vérifiez que le serveur backend tourne.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSubmit = async (data) => {
    try {
      if (editingProduct) {
        await updateProduct(editingProduct._id, data);
        setEditingProduct(null);
      } else {
        await createProduct(data);
      }
      loadProducts();
    } catch (err) {
      setError("Erreur lors de l'enregistrement du produit.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce produit ?")) return;
    try {
      await deleteProduct(id);
      loadProducts();
    } catch (err) {
      setError("Erreur lors de la suppression.");
    }
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-8 max-w-5xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-brand-700">
          Gestion des Produits
        </h1>
        <p className="text-gray-500 mt-1">
          Application full stack — React, Node.js/Express, MongoDB
        </p>
      </header>

      {error && (
        <div className="bg-red-50 text-red-600 border border-red-200 rounded-lg px-4 py-2 mb-6 text-sm">
          {error}
        </div>
      )}

      <ProductForm
        onSubmit={handleSubmit}
        editingProduct={editingProduct}
        onCancel={() => setEditingProduct(null)}
      />

      {loading ? (
        <p className="text-center text-gray-500 py-10">Chargement...</p>
      ) : (
        <ProductList
          products={products}
          onEdit={setEditingProduct}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
