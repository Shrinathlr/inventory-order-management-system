export interface OrderItem {
    product_id: number;
    quantity: number;
}

export interface Order {
    id: number;
    customer_id: number;
    total_amount: number;
    status: string;
}

export interface CreateOrderDto {
    customer_id: number;
    items: OrderItem[];
}
