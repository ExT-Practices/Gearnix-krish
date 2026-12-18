const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all blogs
router.get("/", async (req, res) => {
  try {
    const [result] = await db.query("CALL sp_blogs_get_all()");
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch blogs",
      error: error.message,
    });
  }
});

// POST create blog
router.post("/", async (req, res) => {
  try {
    const {
      title,
      slug,
      excerpt,
      content,
      image_url,
      status,
    } = req.body;

    if (!title || !slug || !content || !status) {
      return res.status(400).json({
        message: "Title, slug, content and status are required",
      });
    }

    if (!["active", "inactive"].includes(status)) {
      return res.status(400).json({
        message: "Invalid blog status",
      });
    }

    const [result] = await db.query(
      "CALL sp_blogs_create(?, ?, ?, ?, ?, ?)",
      [
        title,
        slug,
        excerpt || null,
        content,
        image_url || null,
        status,
      ]
    );

    const newBlog = result[0][0];

    res.status(201).json({
      message: "Blog created successfully",
      blogId: newBlog.id,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create blog",
      error: error.message,
    });
  }
});

// GET blog by ID
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid blog ID",
      });
    }

    const [result] = await db.query(
      "CALL sp_blogs_get_by_id(?)",
      [id]
    );

    const blog = result[0][0];

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.json(blog);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch blog",
      error: error.message,
    });
  }
});

// PUT update blog
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const {
      title,
      slug,
      excerpt,
      content,
      image_url,
      status,
    } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid blog ID",
      });
    }

    if (!title || !slug || !content || !status) {
      return res.status(400).json({
        message: "Title, slug, content and status are required",
      });
    }

    if (!["active", "inactive"].includes(status)) {
      return res.status(400).json({
        message: "Invalid blog status",
      });
    }

    await db.query(
      "CALL sp_blogs_update(?, ?, ?, ?, ?, ?, ?)",
      [
        id,
        title,
        slug,
        excerpt || null,
        content,
        image_url || null,
        status,
      ]
    );

    res.json({
      message: "Blog updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update blog",
      error: error.message,
    });
  }
});

// DELETE blog
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid blog ID",
      });
    }

    const [result] = await db.query(
      "CALL sp_blogs_delete(?)",
      [id]
    );

    const affectedRows = result[0][0]?.affected_rows;

    if (!affectedRows) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.json({
      message: "Blog deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete blog",
      error: error.message,
    });
  }
});

module.exports = router;
