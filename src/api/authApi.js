import client from "./client";

export const login = async (username, password) => {
  const { data } = await client.post("/auth/login", {
    username,
    password,
    expiresInMins: 60,
  });
  return data;
};
