import { Product } from "@/types/types";
import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
});

export const fetchProducts = async (): Promise<Product[]> => {
  const res = await api.get("/products");
  return res.data.products;
};

export const fetchProductById = async (id: string): Promise<Product> => {
  const res = await api.get(`/products/${id}`);
  return res.data;
};
