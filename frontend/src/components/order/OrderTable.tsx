import type { Order } from "../../types/order";

type Props = {
    orders: Order[];
    onCancel: (id: number) => void;
};

const OrderTable = ({ orders, onCancel }: Props) => {
    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Customer ID</th>
                    <th>Total Amount</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {orders.map((order) => (
                    <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{order.customer_id}</td>
                        <td>{order.total_amount}</td>
                        <td>{order.status}</td>
                        <td>
                            {order.status !== "Cancelled" && (
                                <button onClick={() => onCancel(order.id)}>Cancel</button>
                            )}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default OrderTable;
