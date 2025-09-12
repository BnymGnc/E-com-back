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
    // Ürün listesini güncelle
    setProducts(state, action) {
      state.products = action.payload;
    },

    // Arama terimini güncelle
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
    },

    // Sepete ürün ekle
    addToBasket(state, action) {
      const product = action.payload;
      const existing = state.basketProducts.find(p => p.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.basketProducts.push({ ...product, quantity: 1 });
      }
    },

    // Sepetten ürün kaldır
    removeFromBasket(state, action) {
      state.basketProducts = state.basketProducts.filter(p => p.id !== action.payload);
    },

    // Sepeti temizle
    clearBasket(state) {
      state.basketProducts = [];
    },

    // Ürün adedini güncelle
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const item = state.basketProducts.find(p => p.id === id);
      if (item) item.quantity = quantity;
    },
  },
});

// Reducer ve action exportları
export const { 
  setProducts, 
  setSearchTerm, 
  addToBasket, 
  removeFromBasket, 
  clearBasket, 
  updateQuantity 
} = productSlice.actions;

export default productSlice.reducer;
