import { useEffect, useState } from "react";
import type { Customer } from "../../types/customer";

type CreateCustomerDto = Omit<Customer, "id">;

type Props = {
    onSubmit: (data: CreateCustomerDto) => Promise<void>;
    initialData?: CreateCustomerDto;
};

const CustomerForm = ({ onSubmit, initialData }: Props) => {
    const [form, setForm] = useState<CreateCustomerDto>(
        initialData || {
            first_name: "",
            last_name: "",
            email: "",
            phone: "",
        }
    );

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (initialData) setForm(initialData);
    }, [initialData]);

    return (
        <form onSubmit={(e) => { e.preventDefault(); onSubmit(form); }}>
            <input
                placeholder="First Name"
                value={form.first_name}
                onChange={(e) => setForm({ ...form, first_name: e.target.value })}
            />
            <input
                placeholder="Last Name"
                value={form.last_name}
                onChange={(e) => setForm({ ...form, last_name: e.target.value })}
            />
            <input
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
                placeholder="Phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <button type="submit">
                {initialData ? "Update Customer" : "Save Customer"}
            </button>
        </form>
    );
};

export default CustomerForm;