import api from "../api/axios";
import type { Product } from "../types/product";

export const getProducts = async (): Promise<Product[]> => {
    const response = await api.get("/api/products/");
    return response.data;
};

export const createProduct = async (
    product: Omit<Product, "id">
): Promise<Product> => {
    const response = await api.post("/api/products/", product);
    return response.data;
};

export const updateProduct = async (
    id: number,
    product: Omit<Product, "id">
): Promise<Product> => {
    const response = await api.put(`/api/products/${id}`, product);
    return response.data;
};

export const deleteProduct = async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/api/products/${id}`);
    return response.data;
};
