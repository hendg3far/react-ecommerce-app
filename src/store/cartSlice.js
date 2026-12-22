import { createSlice } from "@reduxjs/toolkit";
import { getCart, getUser } from "../utils/storage";
import { getFinalPrice } from "../utils/getFinalPrice";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: getCart(getUser()?.id) },
  reducers: {
    addItem(state, action) {
      const { id, title, price, discountPercentage, thumbnail, stock } =
        action.payload;
      const existing = state.items.find((i) => i.id === id);
      if (existing) {
        if (existing.quantity < stock) existing.quantity += 1;
      } else {
        state.items.push({
          id,
          title,
          price,
          discountPercentage,
          thumbnail,
          stock,
          quantity: 1,
        });
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },

    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (!item) return;

      if (quantity < 1) {
        state.items = state.items.filter((i) => i.id !== id);
      } else {
        item.quantity = Math.min(quantity, item.stock);
      }
    },

    clearCart(state) {
      state.items = [];
    },

    replaceCart(state, action) {
      state.items = action.payload;
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart, replaceCart } =
  cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);

export const selectCartTotal = (state) =>
  state.cart.items.reduce(
    (sum, i) => sum + getFinalPrice(i.price, i.discountPercentage) * i.quantity,
    0,
  );

export default cartSlice.reducer;
