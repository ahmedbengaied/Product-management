export default function ProductList({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return (
      <p className="text-center text-gray-500 py-10">
        Aucun produit pour le moment. Ajoutez-en un ci-dessus.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {products.map((product) => (
        <div
          key={product._id}
          className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden flex flex-col"
        >
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-40 w-full object-cover"
            />
          ) : (
            <div className="h-40 w-full bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
              Pas d'image
            </div>
          )}

          <div className="p-4 flex-1 flex flex-col">
            <div className="flex justify-between items-start">
              <h3 className="font-semibold text-gray-800">{product.name}</h3>
              <span className="text-brand-600 font-bold">
                {product.price.toFixed(2)} TND
              </span>
            </div>

            <p className="text-xs text-gray-500 mt-1">{product.category}</p>

            {product.description && (
              <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                {product.description}
              </p>
            )}

            <p className="text-xs text-gray-500 mt-2">
              Stock : {product.stock}
            </p>

            <div className="mt-auto pt-4 flex gap-2">
              <button
                onClick={() => onEdit(product)}
                className="flex-1 bg-brand-50 text-brand-700 hover:bg-brand-100 rounded-lg py-1.5 text-sm transition"
              >
                Modifier
              </button>
              <button
                onClick={() => onDelete(product._id)}
                className="flex-1 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg py-1.5 text-sm transition"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
