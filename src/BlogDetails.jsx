
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_URL = "http://localhost:5000/api/blogs";

function BlogDetails() {
  const { id } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
          throw new Error("Blog not found");
        }

        const data = await response.json();
        setBlog(data);
      } catch (err) {
        console.error("Blog Details Error:", err);
        setError(err.message || "Unable to load blog.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return <div style={styles.message}>Loading blog...</div>;
  }

  if (error || !blog) {
    return (
      <div style={styles.message}>
        {error || "Blog not found"}
        <br />
        <Link to="/blogs/news">Back to Blogs</Link>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <Link to="/blogs/news" style={styles.backLink}>
          ← Back to Blogs
        </Link>

        <h1 style={styles.title}>{blog.title}</h1>

        <div style={styles.meta}>
          <span>
            {blog.created_at
              ? new Date(blog.created_at).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })
              : "Recently published"}
          </span>

          {blog.category_name && (
            <span>Category: {blog.category_name}</span>
          )}
        </div>

        {blog.image_url && (
          <img
            src={blog.image_url}
            alt={blog.title}
            style={styles.image}
          />
        )}

        {blog.excerpt && (
          <p style={styles.excerpt}>{blog.excerpt}</p>
        )}

        <div style={styles.content}>
          {blog.content}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    width: "100%",
    minHeight: "70vh",
    padding: "60px 20px",
    background: "#fff",
    fontFamily: "Poppins, sans-serif",
    color: "#111",
  },
  container: {
    maxWidth: "1100px",
    margin: "0 auto",
  },
  backLink: {
    display: "inline-block",
    marginBottom: "25px",
    color: "#d946ef",
    textDecoration: "none",
    fontWeight: "600",
  },
  title: {
    fontSize: "clamp(26px, 4vw, 42px)",
    fontWeight: "700",
    marginBottom: "15px",
  },
  meta: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "30px",
    color: "#888",
    fontSize: "14px",
  },
  image: {
    width: "100%",
    maxHeight: "550px",
    objectFit: "cover",
    borderRadius: "12px",
    marginBottom: "30px",
  },
  excerpt: {
    fontSize: "18px",
    fontWeight: "600",
    lineHeight: "1.8",
    marginBottom: "25px",
  },
  content: {
    fontSize: "16px",
    lineHeight: "1.9",
    whiteSpace: "pre-wrap",
  },
  message: {
    padding: "100px 20px",
    textAlign: "center",
    fontSize: "18px",
  },
};

export default BlogDetails;