import type { Product } from "../../types/product";

type Props = {
    products: Product[];
    onDelete: (id: number) => void;
    onEdit: (product: Product) => void;
};

const ProductTable = ({ products, onDelete, onEdit }: Props) => {
    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>SKU</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {products.map((product) => (
                    <tr key={product.id}>
                        <td>{product.id}</td>
                        <td>{product.name}</td>
                        <td>{product.sku}</td>
                        <td>{product.description}</td>
                        <td>{product.price}</td>
                        <td>{product.stock_quantity}</td>
                        <td>
                            <button onClick={() => onEdit(product)}>Edit</button>
                            <button onClick={() => onDelete(product.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default ProductTable;