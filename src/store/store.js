import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import cartReducer from "./cartSlice";
import { setCart } from "../utils/storage";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
  },
});

let prevItems = store.getState().cart.items;

store.subscribe(() => {
  const { cart, auth } = store.getState();

  if (cart.items !== prevItems) {
    prevItems = cart.items;
    setCart(cart.items, auth.user?.id);
  }
});
