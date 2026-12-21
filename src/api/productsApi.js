import client from "./client";

export const getProducts = async ({ limit = 12, skip = 0 } = {}) => {
  const { data } = await client.get("/products", {
    params: { limit, skip },
  });
  return data;
};

export const getProductById = async (id) => {
  const { data } = await client.get(`/products/${id}`);
  return data;
};

export const getCategories = async () => {
  const { data } = await client.get("/products/categories");
  return data;
};

export const searchProducts = async (q, { limit = 12, skip = 0 } = {}) => {
  const { data } = await client.get("/products/search", {
    params: { q, limit, skip },
  });
  return data;
};

export const getSortedProducts = async ({
  sortBy,
  order = "desc",
  limit = 8,
  skip = 0,
} = {}) => {
  const { data } = await client.get("/products", {
    params: { sortBy, order, limit, skip },
  });
  return data;
};

export const getProductsByCategory = async (
  slug,
  { limit = 12, skip = 0 } = {},
) => {
  const { data } = await client.get(`/products/category/${slug}`, {
    params: { limit, skip },
  });
  return data;
};
