import type { Customer } from "../../types/customer";

type Props = {
    customers: Customer[];
    onDelete: (id: number) => void;
    onEdit: (customer: Customer) => void;
};

const CustomerTable = ({ customers, onDelete, onEdit }: Props) => {
    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {customers.map((customer) => (
                    <tr key={customer.id}>
                        <td>{customer.id}</td>
                        <td>{customer.first_name}</td>
                        <td>{customer.last_name}</td>
                        <td>{customer.email}</td>
                        <td>{customer.phone}</td>
                        <td>
                            <button onClick={() => onEdit(customer)}>Edit</button>
                            <button onClick={() => onDelete(customer.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default CustomerTable;