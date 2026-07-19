import { useState, useEffect } from "react";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  category: "",
  stock: "",
  imageUrl: "",
};

export default function ProductForm({ onSubmit, editingProduct, onCancel }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingProduct) {
      setForm({ ...emptyForm, ...editingProduct });
    } else {
      setForm(emptyForm);
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock) || 0,
    });
    setForm(emptyForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-6 mb-8 space-y-4 border border-gray-100"
    >
      <h2 className="text-lg font-semibold text-brand-700">
        {editingProduct ? "Modifier le produit" : "Ajouter un produit"}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Nom du produit"
          required
          className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Catégorie"
          className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
        <input
          name="price"
          type="number"
          step="0.01"
          value={form.price}
          onChange={handleChange}
          placeholder="Prix (TND)"
          required
          className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
        <input
          name="stock"
          type="number"
          value={form.stock}
          onChange={handleChange}
          placeholder="Stock"
          className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
        <input
          name="imageUrl"
          value={form.imageUrl}
          onChange={handleChange}
          placeholder="URL de l'image (optionnel)"
          className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500 sm:col-span-2"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          rows={3}
          className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500 sm:col-span-2"
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-lg transition"
        >
          {editingProduct ? "Enregistrer" : "Ajouter"}
        </button>
        {editingProduct && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg transition"
          >
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}
