import { useState } from "react";
import { useDispatch } from "react-redux";

import { addProduct } from "../../redux/slices/productSlice";

const AddProductModal = ({ setShowModal }) => {

  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("Available");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      name,
      price,
      category,
      status,
    };

    dispatch(addProduct(newProduct));

    setShowModal(false);
  };

  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">

      {/* Modal Box */}
      <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl">

        {/* Heading */}
        <div className="mb-6">

          <h2 className="text-2xl font-bold text-gray-800">
            Add Product
          </h2>

          <p className="text-gray-500 mt-1">
            Fill product details below.
          </p>

        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Product Name */}
          <div>

            <label className="block text-sm font-medium mb-2">
              Product Name
            </label>

            <input
              type="text"
              placeholder="Enter product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />

          </div>

          {/* Price */}
          <div>

            <label className="block text-sm font-medium mb-2">
              Price
            </label>

            <input
              type="text"
              placeholder="₹20"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />

          </div>

          {/* Category */}
          <div>

            <label className="block text-sm font-medium mb-2">
              Category
            </label>

            <input
              type="text"
              placeholder="Healthy"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />

          </div>

          {/* Status */}
          <div>

            <label className="block text-sm font-medium mb-2">
              Status
            </label>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option className="rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer">Available</option>
              <option>Out of Stock</option>
            </select>

          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4">

            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="px-5 py-3 rounded-xl border border-gray-300 hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 transition text-white px-5 py-3 rounded-xl"
            >
              Add Product
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default AddProductModal;