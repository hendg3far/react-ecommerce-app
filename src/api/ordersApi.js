import client from "./client";

export const placeOrder = async (userId, items) => {
  const { data } = await client.post("/carts/add", {
    userId,
    products: items.map(({ id, quantity }) => ({ id, quantity })),
  });
  return data;
};
