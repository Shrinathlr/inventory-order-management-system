import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import CustomerForm from "../components/customer/CustomerForm";
import CustomerTable from "../components/customer/CustomerTable";
import {
    createCustomer,
    deleteCustomer,
    getCustomers,
    updateCustomer,
} from "../services/customerService";
import type { Customer } from "../types/customer";
import { getApiErrorMessage } from "../utils/apiError";

type CreateCustomerDto = Omit<Customer, "id">;

const CustomersPage = () => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [selectedCustomer, setSelectedCustomer] = useState<CreateCustomerDto | undefined>(
        undefined
    );
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const loadCustomers = async (): Promise<void> => {
        const data = await getCustomers();
        setCustomers(data);
    };

    useEffect(() => {
        void (async () => {
            try {
                await loadCustomers();
            } catch (err) {
                setError(getApiErrorMessage(err, "Failed to load customers"));
            }
        })();
    }, []);

    const handleEdit = (customer: Customer) => {
        const { id, ...rest } = customer;
        setSelectedId(id);
        setSelectedCustomer(rest);
        setSuccess(null);
        setError(null);
    };

    const handleCreateOrUpdate = async (data: CreateCustomerDto): Promise<void> => {
        setError(null);
        setSuccess(null);
        try {
            if (selectedId !== null) {
                await updateCustomer(selectedId, data);
                setSelectedId(null);
                setSelectedCustomer(undefined);
                setSuccess("Customer updated");
            } else {
                await createCustomer(data);
                setSuccess("Customer created");
            }
            await loadCustomers();
        } catch (err) {
            setError(getApiErrorMessage(err, "Failed to save customer"));
        }
    };

    const handleDelete = async (id: number): Promise<void> => {
        setError(null);
        setSuccess(null);
        try {
            await deleteCustomer(id);
            setSuccess("Customer deleted");
            await loadCustomers();
        } catch (err) {
            setError(getApiErrorMessage(err, "Failed to delete customer"));
        }
    };

    return (
        <MainLayout>
            <h1>Customers</h1>
            {error && <p style={{ color: "crimson" }}>{error}</p>}
            {success && <p style={{ color: "green" }}>{success}</p>}
            <CustomerForm onSubmit={handleCreateOrUpdate} initialData={selectedCustomer} />
            {selectedId !== null && (
                <button
                    type="button"
                    onClick={() => {
                        setSelectedId(null);
                        setSelectedCustomer(undefined);
                    }}
                >
                    Cancel Edit
                </button>
            )}
            <hr />
            <CustomerTable customers={customers} onDelete={handleDelete} onEdit={handleEdit} />
        </MainLayout>
    );
};

export default CustomersPage;
