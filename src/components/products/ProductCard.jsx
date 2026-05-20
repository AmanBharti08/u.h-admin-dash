const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 ">

      <div className="flex items-center justify-between mb-4">

        <h2 className="text-lg font-bold text-gray-800">
          {product.name}
        </h2>

        <span
          className={`px-3 py-1 rounded-full text-xs font-medium
          ${
            product.status === "Available"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {product.status}
        </span>

      </div>

      <p className="text-gray-500 mb-2">
        Category: {product.category}
      </p>

      <p className="text-2xl font-bold text-emerald-600">
        {product.price}
      </p>

    </div>
  );
};

export default ProductCard;