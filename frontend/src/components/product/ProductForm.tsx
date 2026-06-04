import { useEffect, useState } from "react";
import type { CreateProductDto } from "../../types/product";

type Props = {
    onSubmit: (data: CreateProductDto) => Promise<void>;
    initialData?: CreateProductDto;
};

const ProductForm = ({ onSubmit, initialData }: Props) => {
    const [form, setForm] = useState<CreateProductDto>(
        initialData || {
            name: "",
            sku: "",
            description: "",
            price: 0,
            stock_quantity: 0,
        }
    );

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (initialData) setForm(initialData);
    }, [initialData]);

    return (
        <form onSubmit={(e) => { e.preventDefault(); onSubmit(form); }}>
            <input
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
                placeholder="SKU"
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
            />
            <input
                placeholder="Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            <input
                type="number"
                placeholder="Price"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
            />
            <input
                type="number"
                placeholder="Stock"
                value={form.stock_quantity}
                onChange={(e) => setForm({ ...form, stock_quantity: Number(e.target.value) })}
            />
            <button type="submit">
                {initialData ? "Update Product" : "Create Product"}
            </button>
        </form>
    );
};

export default ProductForm;