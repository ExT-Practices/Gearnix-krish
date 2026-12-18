import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const CATEGORY_API = "http://localhost:5000/api/categories";
const PRODUCT_API = "http://localhost:5000/api/products";
const BLOG_API = "http://localhost:5000/api/blogs";

const emptyCategory = {
    name: "",
    description: "",
    status: "active",
};

const emptyProduct = {
    category_id: "",
    name: "",
    description: "",
    price: "",
    stock_quantity: "",
    image_url: "",
    status: "active",
};

const emptyBlog = {
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    image_url: "",
    status: "active",
};

export default function Admin() {
    const [activeSection, setActiveSection] = useState("dashboard");

    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [blogs, setBlogs] = useState([]);

    const [categoryForm, setCategoryForm] = useState(emptyCategory);
    const [productForm, setProductForm] = useState(emptyProduct);
    const [blogForm, setBlogForm] = useState(emptyBlog);

    const [editingCategoryId, setEditingCategoryId] = useState(null);
    const [editingProductId, setEditingProductId] = useState(null);
    const [editingBlogId, setEditingBlogId] = useState(null);

    // Product image upload states
    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");

    // Load Categories
    const loadCategories = async () => {
        try {
            const { data } = await axios.get(CATEGORY_API);
            setCategories(Array.isArray(data) ? data : []);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Could not load categories"
            );
        }
    };

    // Load Products
    const loadProducts = async () => {
        try {
            const { data } = await axios.get(PRODUCT_API);
            setProducts(Array.isArray(data) ? data : []);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Could not load products"
            );
        }
    };

    // Load Blogs
    const loadBlogs = async () => {
        try {
            const { data } = await axios.get(BLOG_API);
            setBlogs(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Load Blogs Error:", error);
            toast.error(
                error.response?.data?.message || "Could not load blogs"
            );
        }
    };

    useEffect(() => {
        loadCategories();
        loadProducts();
        loadBlogs();
    }, []);

    // Category Form
    const handleCategoryChange = (e) => {
        setCategoryForm({
            ...categoryForm,
            [e.target.name]: e.target.value,
        });
    };

    // Product Form
    const handleProductChange = (e) => {
        setProductForm({
            ...productForm,
            [e.target.name]: e.target.value,
        });
    };

    // Product Image Selection
    const handleProductImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            toast.error("Only JPG, PNG and WEBP images are allowed");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5MB");
            e.target.value = "";
            return;
        }

        setSelectedImage(file);
        setImagePreview(URL.createObjectURL(file));
    };

    // Save Category
    const saveCategory = async (e) => {
        e.preventDefault();

        try {
            if (editingCategoryId) {
                await axios.put(
                    `${CATEGORY_API}/${editingCategoryId}`,
                    categoryForm
                );

                toast.success("Category updated");
            } else {
                await axios.post(CATEGORY_API, categoryForm);
                toast.success("Category added");
            }

            setCategoryForm(emptyCategory);
            setEditingCategoryId(null);
            await loadCategories();
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Could not save category"
            );
        }
    };

    // Edit Category
    const editCategory = (category) => {
        setEditingCategoryId(category.id);

        setCategoryForm({
            name: category.name ?? "",
            description: category.description ?? "",
            status: category.status ?? "active",
        });

        setActiveSection("categories");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // Delete Category
    const deleteCategory = async (id) => {
        if (!window.confirm("Delete this category?")) return;

        try {
            await axios.delete(`${CATEGORY_API}/${id}`);
            toast.success("Category deleted");
            await loadCategories();
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Could not delete category"
            );
        }
    };

    // Save Product - Supports Image Upload
    const saveProduct = async (e) => {
        e.preventDefault();

        if (
            !productForm.category_id ||
            !productForm.name.trim() ||
            productForm.price === "" ||
            productForm.stock_quantity === ""
        ) {
            toast.error("Please fill in all required product fields");
            return;
        }

        const formData = new FormData();

        formData.append(
            "category_id",
            Number(productForm.category_id)
        );

        formData.append("name", productForm.name);
        formData.append("description", productForm.description);
        formData.append("price", Number(productForm.price));

        formData.append(
            "stock_quantity",
            Number(productForm.stock_quantity)
        );

        formData.append("status", productForm.status);

        if (selectedImage) {
            formData.append("image", selectedImage);
        } else {
            formData.append(
                "image_url",
                productForm.image_url || ""
            );
        }

        try {
            if (editingProductId) {
                await axios.put(
                    `${PRODUCT_API}/${editingProductId}`,
                    formData
                );

                toast.success("Product updated successfully");
            } else {
                await axios.post(PRODUCT_API, formData);

                toast.success("Product added successfully");
            }

            setProductForm(emptyProduct);
            setSelectedImage(null);
            setImagePreview("");
            setEditingProductId(null);

            const fileInput = document.getElementById("product-image");

            if (fileInput) {
                fileInput.value = "";
            }

            await loadProducts();
        } catch (error) {
            console.error("Save Product Error:", error);

            toast.error(
                error.response?.data?.message || "Could not save product"
            );
        }
    };

    // Edit Product
    const editProduct = (product) => {
        setEditingProductId(product.id);

        setProductForm({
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

        setActiveSection("products");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // Delete Product
    const deleteProduct = async (id) => {
        if (!window.confirm("Delete this product?")) return;

        try {
            await axios.delete(`${PRODUCT_API}/${id}`);
            toast.success("Product deleted");
            await loadProducts();
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Could not delete product"
            );
        }
    };

    // Cancel Category Edit
    const cancelCategoryEdit = () => {
        setEditingCategoryId(null);
        setCategoryForm(emptyCategory);
    };

    // Cancel Product Edit
    const cancelProductEdit = () => {
        setEditingProductId(null);
        setProductForm(emptyProduct);
        setSelectedImage(null);
        setImagePreview("");

        const fileInput = document.getElementById("product-image");

        if (fileInput) {
            fileInput.value = "";
        }
    };

    // Find Category Name
    const categoryName = (categoryId) =>
        categories.find(
            (category) => Number(category.id) === Number(categoryId)
        )?.name || categoryId;

    // Section Titles
    const sectionTitles = {
        dashboard: "Dashboard",
        categories: "Category Management",
        products: "Product Management",
        blogs: "Blog Management",
    };

    // Blog Form
    const handleBlogChange = (e) => {
        const { name, value } = e.target;

        setBlogForm((prev) => {
            const updated = {
                ...prev,
                [name]: value,
            };

            if (name === "title" && !editingBlogId) {
                updated.slug = value
                    .toLowerCase()
                    .trim()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/^-|-$/g, "");
            }

            return updated;
        });
    };

    // Save Blog
    const saveBlog = async (e) => {
        e.preventDefault();

        const payload = {
            title: blogForm.title.trim(),
            slug: blogForm.slug.trim(),
            excerpt: blogForm.excerpt.trim(),
            content: blogForm.content.trim(),
            image_url: blogForm.image_url.trim(),
            status: blogForm.status,
        };

        if (!payload.title || !payload.slug || !payload.content) {
            toast.error("Please fill in title, slug and content.");
            return;
        }

        try {
            if (editingBlogId) {
                await axios.put(
                    `${BLOG_API}/${editingBlogId}`,
                    payload
                );

                toast.success("Blog updated successfully");
            } else {
                await axios.post(BLOG_API, payload);
                toast.success("Blog added successfully");
            }

            setBlogForm(emptyBlog);
            setEditingBlogId(null);

            await loadBlogs();
        } catch (error) {
            console.error("Save Blog Error:", error);

            toast.error(
                error.response?.data?.message || "Could not save blog"
            );
        }
    };

    // Edit Blog
    const editBlog = (blog) => {
        setEditingBlogId(blog.id);

        setBlogForm({
            title: blog.title || "",
            slug: blog.slug || "",
            excerpt: blog.excerpt || "",
            content: blog.content || "",
            image_url: blog.image_url || "",
            status: blog.status || "active",
        });

        setActiveSection("blogs");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // Delete Blog
    const deleteBlog = async (id) => {
        if (!window.confirm("Are you sure you want to delete this blog?")) {
            return;
        }

        try {
            await axios.delete(`${BLOG_API}/${id}`);
            toast.success("Blog deleted successfully");
            await loadBlogs();
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Could not delete blog"
            );
        }
    };

    // Cancel Blog Edit
    const cancelBlogEdit = () => {
        setEditingBlogId(null);
        setBlogForm(emptyBlog);
    };

    return (
        <main className="admin-layout">
            <style>{`
                * {
                    box-sizing: border-box;
                }

                .admin-layout {
                    display: flex;
                    min-height: 100vh;
                    background: #f5f6fa;
                    color: #172033;
                    font-family: Inter, Arial, sans-serif;
                }

                .admin-sidebar {
                    width: 255px;
                    min-height: 100vh;
                    flex-shrink: 0;
                    padding: 28px 16px;
                    background: #151c2c;
                    color: #fff;
                }

                .admin-brand {
                    padding: 0 14px 32px;
                    font-size: 24px;
                    font-weight: 800;
                    letter-spacing: -0.8px;
                }

                .admin-brand span {
                    color: #8b83ff;
                }

                .sidebar-label {
                    margin: 10px 14px 14px;
                    color: #8792a8;
                    font-size: 11px;
                    font-weight: 700;
                    letter-spacing: 1px;
                    text-transform: uppercase;
                }

                .sidebar-nav {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                }

                .sidebar-item {
                    width: 100%;
                    padding: 13px 14px;
                    border: 0;
                    border-radius: 10px;
                    background: transparent;
                    color: #cbd2df;
                    text-align: left;
                    font: inherit;
                    font-size: 15px;
                    cursor: pointer;
                    transition: background 0.18s ease, color 0.18s ease;
                }

                .sidebar-item:hover,
                .sidebar-item.active {
                    background: #343b52;
                    color: #fff;
                }

                .sidebar-item.active {
                    box-shadow: inset 3px 0 #8b83ff;
                }

                .admin-main {
                    min-width: 0;
                    flex: 1;
                    padding: 32px clamp(16px, 3vw, 42px);
                }

                .admin-topbar {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 16px;
                    margin: 0 auto 28px;
                    max-width: 1440px;
                }

                .admin-topbar h1 {
                    margin: 0;
                    font-size: clamp(24px, 3vw, 32px);
                    font-weight: 750;
                    letter-spacing: -0.7px;
                }

                .admin-topbar p {
                    margin: 8px 0 0;
                    color: #7b8495;
                    font-size: 14px;
                }

                .admin-content {
                    max-width: 1440px;
                    margin: 0 auto;
                }

                .admin-card {
                    margin-bottom: 24px;
                    padding: 25px;
                    border: 1px solid #e8ebf2;
                    border-radius: 16px;
                    background: #fff;
                    box-shadow: 0 5px 18px rgba(25, 42, 70, 0.035);
                }

                .admin-card h2 {
                    margin: 0 0 22px;
                    color: #172033;
                    font-size: 19px;
                    font-weight: 700;
                }

                .admin-form {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 15px;
                }

                .admin-form input,
                .admin-form select,
                .admin-form textarea {
                    width: 100%;
                    min-width: 0;
                    padding: 13px 15px;
                    border: 1px solid #dfe4ec;
                    border-radius: 10px;
                    outline: none;
                    background: #fbfcfe;
                    color: #263247;
                    font: inherit;
                    font-size: 14px;
                    transition: border-color 0.18s ease, box-shadow 0.18s ease;
                }

                .admin-form input:focus,
                .admin-form select:focus,
                .admin-form textarea:focus {
                    border-color: #6257e8;
                    background: #fff;
                    box-shadow: 0 0 0 3px rgba(98, 87, 232, 0.12);
                }

                .admin-form textarea {
                    grid-column: 1 / -1;
                    min-height: 100px;
                    resize: vertical;
                }

                .admin-image-field {
                    min-width: 0;
                }

                .admin-image-field label {
                    display: block;
                    margin-bottom: 8px;
                    color: #344054;
                    font-size: 14px;
                    font-weight: 600;
                }

                .admin-image-field input[type="file"] {
                    padding: 10px;
                    cursor: pointer;
                }

                .admin-image-help {
                    display: block;
                    margin-top: 7px;
                    color: #7b8495;
                    font-size: 12px;
                }

                .admin-image-preview {
                    display: block;
                    width: 130px;
                    height: 130px;
                    margin-top: 12px;
                    border: 1px solid #e0e5ed;
                    border-radius: 10px;
                    object-fit: cover;
                }

                .admin-actions {
                    grid-column: 1 / -1;
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                    padding-top: 3px;
                }

                .admin-btn {
                    padding: 11px 18px;
                    border: 1px solid transparent;
                    border-radius: 10px;
                    background: #5b50df;
                    color: #fff;
                    font-size: 14px;
                    font-weight: 650;
                    cursor: pointer;
                    transition: background 0.18s ease, transform 0.18s ease;
                }

                .admin-btn:hover {
                    background: #493fc7;
                    transform: translateY(-1px);
                }

                .admin-btn.secondary {
                    border-color: #e0e5ed;
                    background: #fff;
                    color: #475467;
                }

                .admin-btn.secondary:hover {
                    background: #f4f6fa;
                }

                .admin-table-wrap {
                    overflow-x: auto;
                    border: 1px solid #edf0f5;
                    border-radius: 12px;
                }

                .admin-table {
                    width: 100%;
                    min-width: 650px;
                    border-collapse: separate;
                    border-spacing: 0;
                    text-align: left;
                }

                .admin-table th {
                    padding: 15px 17px;
                    border-bottom: 1px solid #e8ebf2;
                    background: #f8f9fc;
                    color: #667085;
                    font-size: 11px;
                    font-weight: 750;
                    letter-spacing: 0.7px;
                    text-transform: uppercase;
                    white-space: nowrap;
                }

                .admin-table td {
                    padding: 15px 17px;
                    border-bottom: 1px solid #eef1f5;
                    color: #344054;
                    font-size: 14px;
                    vertical-align: middle;
                }

                .admin-table tbody tr:last-child td {
                    border-bottom: 0;
                }

                .admin-table tbody tr:hover {
                    background: #fafbff;
                }

                .admin-status {
                    display: inline-flex;
                    padding: 5px 10px;
                    border-radius: 20px;
                    background: #eaf8ef;
                    color: #16834a;
                    font-size: 12px;
                    font-weight: 700;
                    text-transform: capitalize;
                    white-space: nowrap;
                }

                .admin-status.inactive {
                    background: #fff0ef;
                    color: #c43225;
                }

                .admin-action {
                    margin-right: 12px;
                    padding: 5px 0;
                    border: 0;
                    background: transparent;
                    font: inherit;
                    font-size: 13px;
                    font-weight: 650;
                    cursor: pointer;
                }

                .admin-action.edit {
                    color: #5144d3;
                }

                .admin-action.delete {
                    color: #d92d20;
                }

                .admin-empty {
                    padding: 30px !important;
                    color: #98a2b3 !important;
                    text-align: center;
                }

                .dashboard-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 18px;
                    margin-bottom: 24px;
                }

                .dashboard-stat {
                    padding: 22px;
                    border: 1px solid #e8ebf2;
                    border-radius: 15px;
                    background: #fff;
                    box-shadow: 0 5px 18px rgba(25, 42, 70, 0.035);
                }

                .dashboard-stat p {
                    margin: 0 0 12px;
                    color: #7b8495;
                    font-size: 13px;
                }

                .dashboard-stat strong {
                    color: #172033;
                    font-size: 30px;
                    font-weight: 750;
                }

                .admin-placeholder {
                    padding: 38px 24px;
                    border: 1px dashed #d8dce7;
                    border-radius: 12px;
                    background: #fafbfe;
                    text-align: center;
                }

                .admin-placeholder h3 {
                    margin: 0 0 10px;
                    font-size: 18px;
                }

                .admin-placeholder p {
                    max-width: 520px;
                    margin: 0 auto;
                    color: #7b8495;
                    font-size: 14px;
                    line-height: 1.6;
                }

                @media (max-width: 900px) {
                    .admin-sidebar {
                        width: 220px;
                    }

                    .dashboard-grid {
                        grid-template-columns: 1fr;
                    }
                }

                @media (max-width: 700px) {
                    .admin-layout {
                        display: block;
                    }

                    .admin-sidebar {
                        width: 100%;
                        min-height: auto;
                        padding: 14px;
                    }

                    .admin-brand {
                        padding: 8px 10px 18px;
                    }

                    .sidebar-label {
                        display: none;
                    }

                    .sidebar-nav {
                        flex-direction: row;
                        overflow-x: auto;
                    }

                    .sidebar-item {
                        width: auto;
                        flex-shrink: 0;
                        white-space: nowrap;
                    }

                    .admin-main {
                        padding: 22px 12px;
                    }

                    .admin-card {
                        padding: 18px 14px;
                    }

                    .admin-form {
                        grid-template-columns: 1fr;
                    }

                    .admin-form textarea,
                    .admin-actions {
                        grid-column: auto;
                    }

                    .admin-actions .admin-btn {
                        flex: 1;
                    }
                }
            `}</style>

            {/* SIDEBAR */}
            <aside className="admin-sidebar">
                <div className="admin-brand">
                    GEAR<span>NIX</span>
                </div>

                <div className="sidebar-label">Management</div>

                <nav className="sidebar-nav">
                    {[
                        ["dashboard", "Dashboard"],
                        ["categories", "Categories"],
                        ["products", "Products"],
                        ["blogs", "Blogs"],
                    ].map(([section, label]) => (
                        <button
                            key={section}
                            type="button"
                            className={`sidebar-item ${activeSection === section ? "active" : ""
                                }`}
                            onClick={() => setActiveSection(section)}
                        >
                            {label}
                        </button>
                    ))}
                </nav>
            </aside>

            {/* MAIN CONTENT */}
            <section className="admin-main">
                <header className="admin-topbar">
                    <div>
                        <h1>{sectionTitles[activeSection]}</h1>
                        <p>Manage your Gearnix store from one place.</p>
                    </div>
                </header>

                <div className="admin-content">

                    {/* DASHBOARD */}
                    {activeSection === "dashboard" && (
                        <>
                            <div className="dashboard-grid">
                                <div className="dashboard-stat">
                                    <p>Total Categories</p>
                                    <strong>{categories.length}</strong>
                                </div>

                                <div className="dashboard-stat">
                                    <p>Total Products</p>
                                    <strong>{products.length}</strong>
                                </div>

                                <div className="dashboard-stat">
                                    <p>Active Products</p>
                                    <strong>
                                        {
                                            products.filter(
                                                (product) =>
                                                    product.status === "active"
                                            ).length
                                        }
                                    </strong>
                                </div>
                            </div>

                            <div className="admin-card">
                                <h2>Welcome to Gearnix Admin</h2>
                                <p>
                                    Use the sidebar to manage categories,
                                    products, and blogs.
                                </p>
                            </div>
                        </>
                    )}

                    {/* CATEGORY MANAGEMENT */}
                    {activeSection === "categories" && (
                        <>
                            <section className="admin-card">
                                <h2>
                                    {editingCategoryId
                                        ? "Edit Category"
                                        : "Add Category"}
                                </h2>

                                <form
                                    className="admin-form"
                                    onSubmit={saveCategory}
                                >
                                    <input
                                        name="name"
                                        value={categoryForm.name}
                                        onChange={handleCategoryChange}
                                        placeholder="Category name"
                                        required
                                    />

                                    <select
                                        name="status"
                                        value={categoryForm.status}
                                        onChange={handleCategoryChange}
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>

                                    <textarea
                                        name="description"
                                        value={categoryForm.description}
                                        onChange={handleCategoryChange}
                                        placeholder="Category description"
                                    />

                                    <div className="admin-actions">
                                        <button
                                            className="admin-btn"
                                            type="submit"
                                        >
                                            {editingCategoryId
                                                ? "Update Category"
                                                : "Add Category"}
                                        </button>

                                        {editingCategoryId && (
                                            <button
                                                className="admin-btn secondary"
                                                type="button"
                                                onClick={cancelCategoryEdit}
                                            >
                                                Cancel
                                            </button>
                                        )}
                                    </div>
                                </form>
                            </section>

                            <section className="admin-card">
                                <h2>Category List</h2>

                                <div className="admin-table-wrap">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Description</th>
                                                <th>Status</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {categories.map((category) => (
                                                <tr key={category.id}>
                                                    <td>{category.name}</td>
                                                    <td>
                                                        {category.description || "—"}
                                                    </td>
                                                    <td>
                                                        <span
                                                            className={`admin-status ${category.status === "inactive"
                                                                ? "inactive"
                                                                : ""
                                                                }`}
                                                        >
                                                            {category.status || "active"}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <button
                                                            className="admin-action edit"
                                                            type="button"
                                                            onClick={() =>
                                                                editCategory(category)
                                                            }
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            className="admin-action delete"
                                                            type="button"
                                                            onClick={() =>
                                                                deleteCategory(category.id)
                                                            }
                                                        >
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}

                                            {categories.length === 0 && (
                                                <tr>
                                                    <td
                                                        className="admin-empty"
                                                        colSpan="4"
                                                    >
                                                        No categories found.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </section>
                        </>
                    )}

                    {/* PRODUCT MANAGEMENT */}
                    {activeSection === "products" && (
                        <>
                            <section className="admin-card">
                                <h2>
                                    {editingProductId
                                        ? "Edit Product"
                                        : "Add Product"}
                                </h2>

                                <form
                                    className="admin-form"
                                    onSubmit={saveProduct}
                                >
                                    <input
                                        name="name"
                                        value={productForm.name}
                                        onChange={handleProductChange}
                                        placeholder="Product name"
                                        required
                                    />

                                    <select
                                        name="category_id"
                                        value={productForm.category_id}
                                        onChange={handleProductChange}
                                        required
                                    >
                                        <option value="">
                                            Select category
                                        </option>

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
                                        value={productForm.price}
                                        onChange={handleProductChange}
                                        placeholder="Price"
                                        required
                                    />

                                    <input
                                        name="stock_quantity"
                                        type="number"
                                        min="0"
                                        value={productForm.stock_quantity}
                                        onChange={handleProductChange}
                                        placeholder="Stock quantity"
                                        required
                                    />

                                    {/* PRODUCT IMAGE UPLOAD */}
                                    <div className="admin-image-field">
                                        <label htmlFor="product-image">
                                            Product Image
                                        </label>

                                        <input
                                            id="product-image"
                                            type="file"
                                            accept="image/png,image/jpeg,image/webp"
                                            onChange={handleProductImageChange}
                                        />

                                        <small className="admin-image-help">
                                            Select JPG, PNG or WEBP image.
                                            Maximum size: 5MB.
                                        </small>

                                        {imagePreview && (
                                            <img
                                                src={imagePreview}
                                                alt="Product Preview"
                                                className="admin-image-preview"
                                            />
                                        )}
                                    </div>

                                    <select
                                        name="status"
                                        value={productForm.status}
                                        onChange={handleProductChange}
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>

                                    <textarea
                                        name="description"
                                        value={productForm.description}
                                        onChange={handleProductChange}
                                        placeholder="Product description"
                                    />

                                    <div className="admin-actions">
                                        <button
                                            className="admin-btn"
                                            type="submit"
                                        >
                                            {editingProductId
                                                ? "Update Product"
                                                : "Add Product"}
                                        </button>

                                        {editingProductId && (
                                            <button
                                                className="admin-btn secondary"
                                                type="button"
                                                onClick={cancelProductEdit}
                                            >
                                                Cancel
                                            </button>
                                        )}
                                    </div>
                                </form>
                            </section>

                            {/* PRODUCT INVENTORY */}
                            <section className="admin-card">
                                <h2>Product Inventory</h2>

                                <div className="admin-table-wrap">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>Product</th>
                                                <th>Category</th>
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
                                                    <td>
                                                        {categoryName(
                                                            product.category_id
                                                        )}
                                                    </td>
                                                    <td>
                                                        ₹
                                                        {Number(
                                                            product.price
                                                        ).toFixed(2)}
                                                    </td>
                                                    <td>
                                                        {product.stock_quantity}
                                                    </td>
                                                    <td>
                                                        <span
                                                            className={`admin-status ${product.status === "inactive"
                                                                ? "inactive"
                                                                : ""
                                                                }`}
                                                        >
                                                            {product.status || "active"}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <button
                                                            className="admin-action edit"
                                                            type="button"
                                                            onClick={() =>
                                                                editProduct(product)
                                                            }
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            className="admin-action delete"
                                                            type="button"
                                                            onClick={() =>
                                                                deleteProduct(product.id)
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
                                                        className="admin-empty"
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
                        </>
                    )}

                    {/* BLOG MANAGEMENT */}
                    {activeSection === "blogs" && (
                        <>
                            <section className="admin-card">
                                <h2>
                                    {editingBlogId
                                        ? "Edit Blog"
                                        : "Add New Blog"}
                                </h2>

                                <form
                                    className="admin-form"
                                    onSubmit={saveBlog}
                                >
                                    <input
                                        name="title"
                                        value={blogForm.title}
                                        onChange={handleBlogChange}
                                        placeholder="Blog title"
                                        required
                                    />

                                    <input
                                        name="slug"
                                        value={blogForm.slug}
                                        onChange={handleBlogChange}
                                        placeholder="Blog URL slug"
                                        required
                                    />

                                    <input
                                        name="image_url"
                                        value={blogForm.image_url}
                                        onChange={handleBlogChange}
                                        placeholder="Blog image URL"
                                    />

                                    <select
                                        name="status"
                                        value={blogForm.status}
                                        onChange={handleBlogChange}
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>

                                    <textarea
                                        name="excerpt"
                                        value={blogForm.excerpt}
                                        onChange={handleBlogChange}
                                        placeholder="Short blog description"
                                    />

                                    <textarea
                                        name="content"
                                        value={blogForm.content}
                                        onChange={handleBlogChange}
                                        placeholder="Write your complete blog content..."
                                        required
                                    />

                                    <div className="admin-actions">
                                        <button
                                            className="admin-btn"
                                            type="submit"
                                        >
                                            {editingBlogId
                                                ? "Update Blog"
                                                : "Add Blog"}
                                        </button>

                                        {editingBlogId && (
                                            <button
                                                className="admin-btn secondary"
                                                type="button"
                                                onClick={cancelBlogEdit}
                                            >
                                                Cancel
                                            </button>
                                        )}
                                    </div>
                                </form>
                            </section>

                            {/* BLOG LIST */}
                            <section className="admin-card">
                                <h2>All Blogs ({blogs.length})</h2>

                                <div className="admin-table-wrap">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>Title</th>
                                                <th>Slug</th>
                                                <th>Status</th>
                                                <th>Created At</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {blogs.map((blog) => (
                                                <tr key={blog.id}>
                                                    <td>{blog.title}</td>
                                                    <td>{blog.slug}</td>
                                                    <td>
                                                        <span
                                                            className={`admin-status ${blog.status === "inactive"
                                                                ? "inactive"
                                                                : ""
                                                                }`}
                                                        >
                                                            {blog.status}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        {blog.created_at
                                                            ? new Date(
                                                                blog.created_at
                                                            ).toLocaleDateString()
                                                            : "—"}
                                                    </td>
                                                    <td>
                                                        <button
                                                            className="admin-action edit"
                                                            type="button"
                                                            onClick={() =>
                                                                editBlog(blog)
                                                            }
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            className="admin-action delete"
                                                            type="button"
                                                            onClick={() =>
                                                                deleteBlog(blog.id)
                                                            }
                                                        >
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}

                                            {blogs.length === 0 && (
                                                <tr>
                                                    <td
                                                        className="admin-empty"
                                                        colSpan="5"
                                                    >
                                                        No blogs found. Add your first blog!
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </section>
                        </>
                    )}

                </div>
            </section>
        </main>
    );
}
