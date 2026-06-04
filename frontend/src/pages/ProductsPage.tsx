import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import ProductForm from "../components/product/ProductForm";
import ProductTable from "../components/product/ProductTable";
import {
    createProduct,
    deleteProduct,
    getProducts,
    updateProduct,
} from "../services/productService";
import type { Product, CreateProductDto } from "../types/product";
import { getApiErrorMessage } from "../utils/apiError";

const ProductsPage = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(undefined);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const loadProducts = async (): Promise<void> => {
        const data = await getProducts();
        setProducts(data);
    };

    useEffect(() => {
        void (async () => {
            try {
                await loadProducts();
            } catch (err) {
                setError(getApiErrorMessage(err, "Failed to load products"));
            }
        })();
    }, []);

    const handleDelete = async (id: number): Promise<void> => {
        setError(null);
        setSuccess(null);
        try {
            await deleteProduct(id);
            setSuccess("Product deleted");
            await loadProducts();
        } catch (err) {
            setError(getApiErrorMessage(err, "Failed to delete product"));
        }
    };

    const handleEdit = (product: Product) => {
        setSelectedProduct(product);
        setSuccess(null);
        setError(null);
    };

    const handleCreateOrUpdate = async (product: CreateProductDto): Promise<void> => {
        setError(null);
        setSuccess(null);
        try {
            if (selectedProduct) {
                await updateProduct(selectedProduct.id, product);
                setSelectedProduct(undefined);
                setSuccess("Product updated");
            } else {
                await createProduct(product);
                setSuccess("Product created");
            }
            await loadProducts();
        } catch (err) {
            setError(getApiErrorMessage(err, "Failed to save product"));
        }
    };

    return (
        <MainLayout>
            <h1>Products</h1>
            {error && <p style={{ color: "crimson" }}>{error}</p>}
            {success && <p style={{ color: "green" }}>{success}</p>}
            <ProductForm onSubmit={handleCreateOrUpdate} initialData={selectedProduct} />
            {selectedProduct && (
                <button type="button" onClick={() => setSelectedProduct(undefined)}>
                    Cancel Edit
                </button>
            )}
            <hr />
            <ProductTable products={products} onDelete={handleDelete} onEdit={handleEdit} />
        </MainLayout>
    );
};

export default ProductsPage;
