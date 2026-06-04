import { Link } from "react-router-dom";

type Props = {
    children: React.ReactNode;
};

const MainLayout = ({ children }: Props) => {
    return (
        <div style={{ display: "flex", minHeight: "100vh" }}>
            <aside
                style={{
                    width: "250px",
                    background: "#1e293b",
                    color: "white",
                    padding: "20px",
                }}
            >
                <h2>Inventory App</h2>

                <nav
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "15px",
                        marginTop: "30px",
                    }}
                >
                    <Link to="/">Dashboard</Link>
                    <Link to="/products">Products</Link>
                    <Link to="/customers">Customers</Link>
                    <Link to="/orders">Orders</Link>
                </nav>
            </aside>

            <main
                style={{
                    flex: 1,
                    padding: "24px",
                }}
            >
                {children}
            </main>
        </div>
    );
};

export default MainLayout;