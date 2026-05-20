import { useState } from "react";
import { useSelector } from "react-redux";

import DashboardLayout from "../layouts/DashboardLayout";
import ProductCard from "../components/products/ProductCard";
import AddProductModal from "../components/products/AddProductModal";
const Products = () => {
  const products = useSelector((state) => state.products.products);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            Product Management
          </h2>

          <p className="text-gray-500 mt-2">Manage your products easily.</p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-emerald-600 hover:bg-emerald-700 transition text-white px-5 py-3 rounded-xl"
        >
          Add Product
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-80 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Products Grid */}
      <div className="">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-gray-700 mb-2">
              No Products Found
            </h2>

            <p className="text-gray-500">Try searching with another keyword.</p>
          </div>
        )}
      </div>

      {showModal && <AddProductModal setShowModal={setShowModal} />}
    </DashboardLayout>
  );
};

export default Products;
