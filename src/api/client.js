import axios from "axios";
import { getToken } from "../utils/storage";

const client = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
});

client.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default client;
