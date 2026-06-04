import api from "../api/axios";
import type { Order, CreateOrderDto } from "../types/order";

export const getOrders = async (): Promise<Order[]> => {
    const response = await api.get("/api/orders/");
    return response.data;
};

export const createOrder = async (
    order: CreateOrderDto
): Promise<{ message: string; order_id: number; total_amount: number }> => {
    const response = await api.post("/api/orders/", order);
    return response.data;
};

export const cancelOrder = async (id: number): Promise<{ message: string }> => {
    const response = await api.put(`/api/orders/${id}/cancel`);
    return response.data;
};
