 import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [],
  searchTerm: "",
  basketProducts: [],
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setProducts(state, action) {
      state.products = action.payload;
    },
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
    },
    addToBasket(state, action) {
      const product = action.payload;
      const existing = state.basketProducts.find(p => p.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.basketProducts.push({ ...product, quantity: 1 });
      }
    },
    removeFromBasket(state, action) {
      state.basketProducts = state.basketProducts.filter(p => p.id !== action.payload);
    },
    clearBasket(state) {
      state.basketProducts = [];
    }
  },
});

export const { setProducts, setSearchTerm, addToBasket, removeFromBasket, clearBasket } = productSlice.actions;
export default productSlice.reducer;