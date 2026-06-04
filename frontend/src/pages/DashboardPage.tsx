import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { getProducts } from "../services/productService";
import { getCustomers } from "../services/customerService";
import { getOrders } from "../services/orderService";
import { getApiErrorMessage } from "../utils/apiError";

const DashboardPage = () => {
    const [error, setError] = useState<string | null>(null);
    const [counts, setCounts] = useState({
        products: 0,
        customers: 0,
        orders: 0,
    });

    useEffect(() => {
        const load = async () => {
            try {
                const [products, customers, orders] = await Promise.all([
                    getProducts(),
                    getCustomers(),
                    getOrders(),
                ]);
                setCounts({
                    products: products.length,
                    customers: customers.length,
                    orders: orders.length,
                });
            } catch (err) {
                setError(getApiErrorMessage(err, "Failed to load dashboard"));
            }
        };
        void load();
    }, []);

    const cards = [
        { label: "Total Products", count: counts.products, color: "#4f46e5" },
        { label: "Total Customers", count: counts.customers, color: "#0891b2" },
        { label: "Total Orders", count: counts.orders, color: "#059669" },
    ];

    return (
        <MainLayout>
            <h1>Dashboard</h1>
            {error && <p style={{ color: "crimson" }}>{error}</p>}
            <div style={{ display: "flex", gap: "24px", marginTop: "24px", flexWrap: "wrap" }}>
                {cards.map((card) => (
                    <div
                        key={card.label}
                        style={{
                            background: card.color,
                            color: "#fff",
                            borderRadius: "12px",
                            padding: "28px 36px",
                            minWidth: "180px",
                            flex: "1",
                        }}
                    >
                        <div style={{ fontSize: "2.5rem", fontWeight: 700 }}>{card.count}</div>
                        <div style={{ fontSize: "1rem", marginTop: "8px", opacity: 0.85 }}>{card.label}</div>
                    </div>
                ))}
            </div>
        </MainLayout>
    );
};

export default DashboardPage;