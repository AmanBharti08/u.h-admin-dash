import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [
    {
      id: 1,
      name: "Fresh Salad Bowl",
      price: "₹12",
      status: "Available",
      category: "Healthy",
    },
    {
      id: 2,
      name: "Veggie Pizza",
      price: "₹18",
      status: "Out of Stock",
      category: "Pizza",
    },
    {
      id: 3,
      name: "Organic Juice",
      price: "₹8",
      status: "Available",
      category: "Drinks",
    },
  ],
};

const productSlice = createSlice({
  name: "products",

  initialState,

  reducers: {

    addProduct: (state, action) => {
      state.products.push(action.payload);
    },

  },
});

export const { addProduct } = productSlice.actions;

export default productSlice.reducer;