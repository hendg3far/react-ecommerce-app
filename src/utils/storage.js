// User authentication storage
const TOKEN_KEY = "token";
const USER_KEY = "user";

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);

export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch (error) {
    return null;
  }
};

export const setUser = (user) =>
  localStorage.setItem(USER_KEY, JSON.stringify(user));

export const clearAuth = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

// Cart storage
const cartKey = (userId) => `cart_${userId ?? "guest"}`;

export const getCart = (userId) => {
  try {
    return JSON.parse(localStorage.getItem(cartKey(userId))) || [];
  } catch {
    return [];
  }
};

export const setCart = (items, userId) =>
  localStorage.setItem(cartKey(userId), JSON.stringify(items));
