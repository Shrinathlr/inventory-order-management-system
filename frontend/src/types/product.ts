export interface Product {
    id: number;
    name: string;
    sku: string;
    description: string;
    price: number;
    stock_quantity: number;
}

export type CreateProductDto =
    Omit<Product, "id">;