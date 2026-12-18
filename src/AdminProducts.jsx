
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const API = "http://localhost:5000/api/products";

const emptyForm = {
    category_id: "",
    name: "",
    description: "",
    price: "",
    stock_quantity: "",
    image_url: "",
    status: "active",
};

const styles = `
  .admin-products {
    min-height: calc(100vh - 80px);
    padding: 40px clamp(16px, 4vw, 64px);
    background: #f4f6fb;
    color: #182230;
    font-family: Inter, Arial, sans-serif;
  }

  .admin-products * {
    box-sizing: border-box;
  }

  .admin-products__header {
    margin-bottom: 28px;
  }

  .admin-products__header h1 {
    margin: 0;
    font-size: clamp(26px, 3vw, 34px);
    font-weight: 750;
    letter-spacing: -0.8px;
  }

  .admin-products__header p {
    margin: 8px 0 0;
    color: #718096;
    font-size: 14px;
  }

  .admin-products__card {
    margin-bottom: 28px;
    padding: 26px;
    background: #fff;
    border: 1px solid #e6eaf0;
    border-radius: 16px;
    box-shadow: 0 8px 28px rgba(25, 42, 70, 0.06);
  }

  .admin-products__card-title {
    margin: 0 0 22px;
    font-size: 19px;
    font-weight: 700;
  }

  .admin-products__form {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
  }

  .admin-products__form input,
  .admin-products__form select,
  .admin-products__form textarea {
    width: 100%;
    min-width: 0;
    padding: 12px 14px;
    color: #243247;
    background: #fff;
    border: 1px solid #d8dee8;
    border-radius: 9px;
    outline: none;
    font: inherit;
    font-size: 14px;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .admin-products__form input:focus,
  .admin-products__form select:focus,
  .admin-products__form textarea:focus {
    border-color: #6558e8;
    box-shadow: 0 0 0 3px rgba(101, 88, 232, 0.12);
  }

  .admin-products__form textarea {
    grid-column: 1 / -1;
    min-height: 110px;
    resize: vertical;
  }

  .admin-products__form-actions {
    grid-column: 1 / -1;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .admin-products__button {
    padding: 11px 18px;
    border: 0;
    border-radius: 9px;
    background: #6558e8;
    color: #fff;
    font: inherit;
    font-size: 14px;
    font-weight: 650;
    cursor: pointer;
    transition: background 0.2s, transform 0.2s;
  }

  .admin-products__button:hover {
    background: #5144d3;
    transform: translateY(-1px);
  }

  .admin-products__button--secondary {
    background: #edf0f6;
    color: #344054;
  }

  .admin-products__button--secondary:hover {
    background: #e0e5ef;
  }

  .admin-products__table-wrap {
    overflow-x: auto;
  }

  .admin-products__table {
    width: 100%;
    min-width: 650px;
    border-collapse: collapse;
    text-align: left;
  }

  .admin-products__table th {
    padding: 14px 16px;
    background: #f7f8fc;
    color: #667085;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    border-bottom: 1px solid #e6eaf0;
  }

  .admin-products__table td {
    padding: 16px;
    border-bottom: 1px solid #edf0f5;
    font-size: 14px;
  }

  .admin-products__table tbody tr:hover {
    background: #fafbff;
  }

  .admin-products__status {
    display: inline-block;
    padding: 5px 10px;
    border-radius: 20px;
    background: #e8f8ef;
    color: #16834a;
    font-size: 12px;
    font-weight: 700;
    text-transform: capitalize;
  }

  .admin-products__status--inactive {
    background: #fff1f0;
    color: #c43225;
  }

  .admin-products__action {
    margin-right: 12px;
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }

  .admin-products__action--edit {
    color: #5144d3;
  }

  .admin-products__action--delete {
    color: #d92d20;
  }

  .admin-products__empty {
    padding: 28px !important;
    color: #8792a2;
    text-align: center;
  }

  @media (max-width: 640px) {
    .admin-products {
      padding: 24px 14px;
    }

    .admin-products__card {
      padding: 18px;
    }

    .admin-products__form {
      grid-template-columns: 1fr;
      gap: 14px;
    }

    .admin-products__form textarea,
    .admin-products__form-actions {
      grid-column: auto;
    }
  }
`;

export default function AdminProducts() {
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [categories, setCategories] = useState([]);
    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");

    const loadProducts = async () => {
        try {
            const { data } = await axios.get(API);
            setProducts(data);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Could not load products"
            );
        }
    };

    const loadCategories = async () => {
        try {
            const { data } = await axios.get(
                "http://localhost:5000/api/categories"
            );
            setCategories(data);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Could not load categories"
            );
        }
    };

    useEffect(() => {
        loadProducts();
        loadCategories();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    // Select and preview product image
    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            toast.error("Please select a JPG, PNG or WEBP image");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image must be 5MB or smaller");
            e.target.value = "";
            return;
        }

        setSelectedImage(file);
        setImagePreview(URL.createObjectURL(file));
    };

    // Add or update product
    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = new FormData();

        payload.append("category_id", form.category_id);
        payload.append("name", form.name);
        payload.append("description", form.description);
        payload.append("price", form.price);
        payload.append("stock_quantity", form.stock_quantity);
        payload.append("status", form.status);

        if (selectedImage) {
            payload.append("image", selectedImage);
        } else if (form.image_url) {
            payload.append("image_url", form.image_url);
        }

        try {
            if (editingId) {
                await axios.put(`${API}/${editingId}`, payload);
                toast.success("Product updated");
            } else {
                await axios.post(API, payload);
                toast.success("Product added");
            }

            setForm(emptyForm);
            setEditingId(null);
            setSelectedImage(null);
            setImagePreview("");

            const fileInput = document.getElementById("product-image");
            if (fileInput) fileInput.value = "";

            loadProducts();
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Could not save product"
            );
        }
    };

    // Edit product
    const handleEdit = (product) => {
        setEditingId(product.id);

        setForm({
            category_id: product.category_id ?? "",
            name: product.name ?? "",
            description: product.description ?? "",
            price: product.price ?? "",
            stock_quantity: product.stock_quantity ?? "",
            image_url: product.image_url ?? "",
            status: product.status ?? "active",
        });

        setSelectedImage(null);

        setImagePreview(
            product.image_url
                ? product.image_url.startsWith("http")
                    ? product.image_url
                    : `http://localhost:5000${product.image_url}`
                : ""
        );

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // Delete product
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this product?")) return;

        try {
            await axios.delete(`${API}/${id}`);
            toast.success("Product deleted");
            loadProducts();
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Could not delete product"
            );
        }
    };

    // Cancel editing
    const cancelEdit = () => {
        setEditingId(null);
        setForm(emptyForm);
        setSelectedImage(null);
        setImagePreview("");

        const fileInput = document.getElementById("product-image");
        if (fileInput) fileInput.value = "";
    };

    return (
        <>
            <style>{styles}</style>

            <main className="admin-products">
                <header className="admin-products__header">
                    <h1>Products</h1>
                    <p>
                        Manage your Gearnix products, pricing, and inventory.
                    </p>
                </header>

                <section className="admin-products__card">
                    <h2 className="admin-products__card-title">
                        {editingId ? "Edit Product" : "Add New Product"}
                    </h2>

                    <form
                        onSubmit={handleSubmit}
                        className="admin-products__form"
                    >
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Product name"
                            required
                        />

                        <select
                            name="category_id"
                            value={form.category_id}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select category</option>

                            {categories.map((category) => (
                                <option
                                    key={category.id}
                                    value={category.id}
                                >
                                    {category.name}
                                </option>
                            ))}
                        </select>

                        <input
                            name="price"
                            type="number"
                            min="0"
                            step="0.01"
                            value={form.price}
                            onChange={handleChange}
                            placeholder="Price"
                            required
                        />

                        <input
                            name="stock_quantity"
                            type="number"
                            min="0"
                            value={form.stock_quantity}
                            onChange={handleChange}
                            placeholder="Stock quantity"
                            required
                        />

                        {/* Product image upload */}
                        <div style={{ gridColumn: "1 / -1" }}>
                            <label
                                htmlFor="product-image"
                                style={{
                                    display: "block",
                                    marginBottom: 10,
                                    fontSize: 14,
                                    fontWeight: 600,
                                    color: "#344054",
                                }}
                            >
                                Product Image
                            </label>

                            <input
                                id="product-image"
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                onChange={handleImageChange}
                            />

                            <p
                                style={{
                                    margin: "8px 0 0",
                                    color: "#718096",
                                    fontSize: 12,
                                }}
                            >
                                JPG, PNG or WEBP. Maximum file size: 5MB.
                            </p>

                            {imagePreview && (
                                <div style={{ marginTop: 14 }}>
                                    <img
                                        src={imagePreview}
                                        alt="Product preview"
                                        style={{
                                            display: "block",
                                            width: 150,
                                            height: 130,
                                            objectFit: "contain",
                                            padding: 8,
                                            border: "1px solid #e6eaf0",
                                            borderRadius: 10,
                                            background: "#fff",
                                        }}
                                    />

                                    <p
                                        style={{
                                            margin: "8px 0 0",
                                            color: "#718096",
                                            fontSize: 12,
                                        }}
                                    >
                                        {selectedImage
                                            ? selectedImage.name
                                            : "Current product image"}
                                    </p>
                                </div>
                            )}
                        </div>

                        <select
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>

                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            placeholder="Product description"
                        />

                        <div className="admin-products__form-actions">
                            <button
                                className="admin-products__button"
                                type="submit"
                            >
                                {editingId ? "Update Product" : "Add Product"}
                            </button>

                            {editingId && (
                                <button
                                    className="admin-products__button admin-products__button--secondary"
                                    type="button"
                                    onClick={cancelEdit}
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </section>

                <section className="admin-products__card">
                    <h2 className="admin-products__card-title">
                        Product Inventory
                    </h2>

                    <div className="admin-products__table-wrap">
                        <table className="admin-products__table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Category ID</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {products.map((product) => (
                                    <tr key={product.id}>
                                        <td>{product.name}</td>
                                        <td>{product.category_id}</td>
                                        <td>
                                            ₹{Number(product.price).toFixed(2)}
                                        </td>
                                        <td>{product.stock_quantity}</td>

                                        <td>
                                            <span
                                                className={`admin-products__status ${product.status === "inactive"
                                                        ? "admin-products__status--inactive"
                                                        : ""
                                                    }`}
                                            >
                                                {product.status}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="admin-products__action admin-products__action--edit"
                                                type="button"
                                                onClick={() =>
                                                    handleEdit(product)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="admin-products__action admin-products__action--delete"
                                                type="button"
                                                onClick={() =>
                                                    handleDelete(product.id)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {products.length === 0 && (
                                    <tr>
                                        <td
                                            className="admin-products__empty"
                                            colSpan="6"
                                        >
                                            No products found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </>
    );
}