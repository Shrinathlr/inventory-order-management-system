import { useEffect, useState } from "react";
import type { CreateOrderDto, OrderItem } from "../../types/order";
import type { Customer } from "../../types/customer";
import type { Product } from "../../types/product";

type Props = {
    customers: Customer[];
    products: Product[];
    onSubmit: (data: CreateOrderDto) => Promise<void>;
};

const emptyLineItem = (): OrderItem => ({
    product_id: 0,
    quantity: 1,
});

const OrderForm = ({ customers, products, onSubmit }: Props) => {
    const [customerId, setCustomerId] = useState<number>(0);
    const [lineItems, setLineItems] = useState<OrderItem[]>([emptyLineItem()]);

    useEffect(() => {
        if (customers.length > 0 && customerId === 0) {
            setCustomerId(customers[0].id);
        }
    }, [customers, customerId]);

    const updateLineItem = (index: number, field: keyof OrderItem, value: number) => {
        setLineItems((items) =>
            items.map((item, i) => (i === index ? { ...item, [field]: value } : item))
        );
    };

    const addLineItem = () => {
        setLineItems((items) => [...items, emptyLineItem()]);
    };

    const removeLineItem = (index: number) => {
        setLineItems((items) => items.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const items = lineItems.filter((item) => item.product_id > 0 && item.quantity > 0);
        await onSubmit({
            customer_id: customerId,
            items,
        });
        setLineItems([emptyLineItem()]);
    };

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Customer
                <select
                    value={customerId}
                    onChange={(e) => setCustomerId(Number(e.target.value))}
                    required
                >
                    <option value={0} disabled>
                        Select customer
                    </option>
                    {customers.map((customer) => (
                        <option key={customer.id} value={customer.id}>
                            {customer.first_name} {customer.last_name} ({customer.email})
                        </option>
                    ))}
                </select>
            </label>

            <h3>Order Items</h3>
            {lineItems.map((item, index) => {
                const selectedProduct = products.find((p) => p.id === item.product_id);
                return (
                    <div key={index} style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
                        <select
                            value={item.product_id}
                            onChange={(e) =>
                                updateLineItem(index, "product_id", Number(e.target.value))
                            }
                            required
                        >
                            <option value={0} disabled>
                                Select product
                            </option>
                            {products.map((product) => (
                                <option key={product.id} value={product.id}>
                                    {product.name} (SKU: {product.sku}, stock: {product.stock_quantity})
                                </option>
                            ))}
                        </select>
                        <input
                            type="number"
                            min={1}
                            placeholder="Quantity"
                            value={item.quantity}
                            onChange={(e) =>
                                updateLineItem(index, "quantity", Number(e.target.value))
                            }
                            required
                        />
                        {selectedProduct && (
                            <span>
                                Line total: ${(selectedProduct.price * item.quantity).toFixed(2)}
                            </span>
                        )}
                        {lineItems.length > 1 && (
                            <button type="button" onClick={() => removeLineItem(index)}>
                                Remove
                            </button>
                        )}
                    </div>
                );
            })}

            <button type="button" onClick={addLineItem}>
                Add Item
            </button>
            <button type="submit">Create Order</button>
        </form>
    );
};

export default OrderForm;
