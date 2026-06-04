import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import OrderForm from "../components/order/OrderForm";
import OrderTable from "../components/order/OrderTable";
import { cancelOrder, createOrder, getOrders } from "../services/orderService";
import { getCustomers } from "../services/customerService";
import { getProducts } from "../services/productService";
import type { Order } from "../types/order";
import type { Customer } from "../types/customer";
import type { Product } from "../types/product";
import type { CreateOrderDto } from "../types/order";
import { getApiErrorMessage } from "../utils/apiError";

const OrdersPage = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const loadOrders = async (): Promise<void> => {
        const data = await getOrders();
        setOrders(data);
    };

    const loadFormData = async (): Promise<void> => {
        const [customerData, productData] = await Promise.all([
            getCustomers(),
            getProducts(),
        ]);
        setCustomers(customerData);
        setProducts(productData);
    };

    useEffect(() => {
        void (async () => {
            try {
                await Promise.all([loadOrders(), loadFormData()]);
            } catch (err) {
                setError(getApiErrorMessage(err, "Failed to load orders page data"));
            }
        })();
    }, []);

    const handleCreate = async (data: CreateOrderDto): Promise<void> => {
        setError(null);
        setSuccess(null);
        try {
            const result = await createOrder(data);
            setSuccess(
                `Order #${result.order_id} created. Total: $${result.total_amount.toFixed(2)}`
            );
            await Promise.all([loadOrders(), loadFormData()]);
        } catch (err) {
            setError(getApiErrorMessage(err, "Failed to create order"));
        }
    };

    const handleCancel = async (id: number): Promise<void> => {
        setError(null);
        setSuccess(null);
        try {
            await cancelOrder(id);
            setSuccess(`Order #${id} cancelled. Stock restored.`);
            await Promise.all([loadOrders(), loadFormData()]);
        } catch (err) {
            setError(getApiErrorMessage(err, "Failed to cancel order"));
        }
    };

    return (
        <MainLayout>
            <h1>Orders</h1>
            {error && <p style={{ color: "crimson" }}>{error}</p>}
            {success && <p style={{ color: "green" }}>{success}</p>}
            <OrderForm
                customers={customers}
                products={products}
                onSubmit={handleCreate}
            />
            <hr />
            <OrderTable orders={orders} onCancel={handleCancel} />
        </MainLayout>
    );
};

export default OrdersPage;
