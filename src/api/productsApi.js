import client from "./client";

export const getProducts = async ({ limit = 12, skip = 0 }) => {
  const { data } = await client.get("/products", {
    params: {
      limit,
      skip,
    },
  });
  return data;
};
