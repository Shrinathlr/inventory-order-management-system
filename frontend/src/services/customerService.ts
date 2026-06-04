import api from "../api/axios";
import type { Customer } from "../types/customer";

type CreateCustomerDto = Omit<Customer, "id">;

export const getCustomers = async (): Promise<Customer[]> => {
    const response = await api.get("/api/customers/");
    return response.data;
};

export const createCustomer = async (customer: CreateCustomerDto): Promise<Customer> => {
    const response = await api.post("/api/customers/", customer);
    return response.data;
};

export const updateCustomer = async (
    id: number,
    customer: CreateCustomerDto
): Promise<Customer> => {
    const response = await api.put(`/api/customers/${id}`, customer);
    return response.data;
};

export const deleteCustomer = async (id: number): Promise<void> => {
    await api.delete(`/api/customers/${id}`);
};
