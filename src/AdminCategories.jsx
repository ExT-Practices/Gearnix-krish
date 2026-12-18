    import { useEffect, useState } from "react";
    import axios from "axios";
    import toast from "react-hot-toast";

    const API = "http://localhost:5000/api/categories";

    const emptyForm = {
    name: "",
    description: "",
    status: "active",
    };

    export default function AdminCategories() {
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);

    const loadCategories = async () => {
        try {
        const { data } = await axios.get(API);
        setCategories(data);
        } catch (error) {
        toast.error(error.response?.data?.message || "Could not load categories");
        }
    };

    useEffect(() => {
        loadCategories();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
        if (editingId) {
            await axios.put(`${API}/${editingId}`, form);
            toast.success("Category updated");
        } else {
            await axios.post(API, form);
            toast.success("Category added");
        }

        setForm(emptyForm);
        setEditingId(null);
        loadCategories();
        } catch (error) {
        toast.error(error.response?.data?.message || "Could not save category");
        }
    };

    const handleEdit = (category) => {
        setEditingId(category.id);
        setForm({
        name: category.name ?? "",
        description: category.description ?? "",
        status: category.status ?? "active",
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this category?")) return;

        try {
        await axios.delete(`${API}/${id}`);
        toast.success("Category deleted");
        loadCategories();
        } catch (error) {
        toast.error(error.response?.data?.message || "Could not delete category");
        }
    };

    const cancelEdit = () => {
        setEditingId(null);
        setForm(emptyForm);
    };

    return (
        <main style={styles.page}>
        <header style={styles.header}>
            <h1 style={styles.heading}>Categories</h1>
            <p style={styles.subtitle}>Manage your Gearnix product categories.</p>
        </header>

        <section style={styles.card}>
            <h2 style={styles.cardTitle}>
            {editingId ? "Edit Category" : "Add New Category"}
            </h2>

            <form onSubmit={handleSubmit} style={styles.form}>
            <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Category name"
                required
                style={styles.input}
            />

            <select
                name="status"
                value={form.status}
                onChange={handleChange}
                style={styles.input}
            >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
            </select>

            <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Category description"
                style={styles.textarea}
            />

            <div style={styles.actions}>
                <button type="submit" style={styles.primaryButton}>
                {editingId ? "Update Category" : "Add Category"}
                </button>

                {editingId && (
                <button
                    type="button"
                    onClick={cancelEdit}
                    style={styles.secondaryButton}
                >
                    Cancel
                </button>
                )}
            </div>
            </form>
        </section>

        <section style={styles.card}>
            <h2 style={styles.cardTitle}>Category List</h2>

            <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>
                <thead>
                <tr>
                    <th style={styles.th}>Name</th>
                    <th style={styles.th}>Description</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Actions</th>
                </tr>
                </thead>

                <tbody>
                {categories.map((category) => (
                    <tr key={category.id}>
                    <td style={styles.td}>{category.name}</td>
                    <td style={styles.td}>{category.description || "—"}</td>
                    <td style={styles.td}>
                        <span
                        style={{
                            ...styles.status,
                            ...(category.status === "inactive"
                            ? styles.inactive
                            : {}),
                        }}
                        >
                        {category.status}
                        </span>
                    </td>
                    <td style={styles.td}>
                        <button
                        type="button"
                        onClick={() => handleEdit(category)}
                        style={styles.editButton}
                        >
                        Edit
                        </button>
                        <button
                        type="button"
                        onClick={() => handleDelete(category.id)}
                        style={styles.deleteButton}
                        >
                        Delete
                        </button>
                    </td>
                    </tr>
                ))}

                {categories.length === 0 && (
                    <tr>
                    <td colSpan="4" style={styles.empty}>
                        No categories found.
                    </td>
                    </tr>
                )}
                </tbody>
            </table>
            </div>
        </section>
        </main>
    );
    }

    const styles = {
    page: {
        minHeight: "calc(100vh - 80px)",
        padding: "40px clamp(16px, 4vw, 64px)",
        background: "#f4f6fb",
        color: "#182230",
        fontFamily: "Inter, Arial, sans-serif",
    },
    header: { marginBottom: 28 },
    heading: { margin: 0, fontSize: 32, fontWeight: 750 },
    subtitle: { marginTop: 8, color: "#718096", fontSize: 14 },
    card: {
        marginBottom: 28,
        padding: 26,
        background: "#fff",
        border: "1px solid #e6eaf0",
        borderRadius: 16,
        boxShadow: "0 8px 28px rgba(25, 42, 70, 0.06)",
    },
    cardTitle: { margin: "0 0 22px", fontSize: 19, fontWeight: 700 },
    form: {
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: 18,
    },
    input: {
        width: "100%",
        minWidth: 0,
        padding: "12px 14px",
        border: "1px solid #d8dee8",
        borderRadius: 9,
        font: "inherit",
        fontSize: 14,
        background: "#fff",
    },
    textarea: {
        gridColumn: "1 / -1",
        minHeight: 110,
        padding: "12px 14px",
        border: "1px solid #d8dee8",
        borderRadius: 9,
        font: "inherit",
        fontSize: 14,
        resize: "vertical",
    },
    actions: {
        gridColumn: "1 / -1",
        display: "flex",
        flexWrap: "wrap",
        gap: 10,
    },
    primaryButton: {
        padding: "11px 18px",
        border: 0,
        borderRadius: 9,
        background: "#6558e8",
        color: "#fff",
        fontWeight: 650,
        cursor: "pointer",
    },
    secondaryButton: {
        padding: "11px 18px",
        border: 0,
        borderRadius: 9,
        background: "#edf0f6",
        color: "#344054",
        fontWeight: 650,
        cursor: "pointer",
    },
    table: {
        width: "100%",
        minWidth: 600,
        borderCollapse: "collapse",
        textAlign: "left",
    },
    th: {
        padding: "14px 16px",
        background: "#f7f8fc",
        color: "#667085",
        fontSize: 12,
        textTransform: "uppercase",
        borderBottom: "1px solid #e6eaf0",
    },
    td: {
        padding: 16,
        borderBottom: "1px solid #edf0f5",
        fontSize: 14,
    },
    status: {
        display: "inline-block",
        padding: "5px 10px",
        borderRadius: 20,
        background: "#e8f8ef",
        color: "#16834a",
        fontSize: 12,
        fontWeight: 700,
        textTransform: "capitalize",
    },
    inactive: { background: "#fff1f0", color: "#c43225" },
    editButton: {
        marginRight: 12,
        padding: 0,
        border: 0,
        background: "none",
        color: "#5144d3",
        fontWeight: 600,
        cursor: "pointer",
    },
    deleteButton: {
        padding: 0,
        border: 0,
        background: "none",
        color: "#d92d20",
        fontWeight: 600,
        cursor: "pointer",
    },
    empty: { padding: 28, color: "#8792a2", textAlign: "center" },
    };