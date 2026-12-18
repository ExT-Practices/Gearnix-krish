const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all categories
router.get("/", async (req, res) => {
  try {
    const [result] = await db.query("CALL sp_categories_get_all()");
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch categories", error: error.message });
  }
});

// POST create category
router.post("/", async (req, res) => {
  try {
    const { name, description, status } = req.body;

    if (!name || !status) {
      return res.status(400).json({
        message: "Category name and status are required",
      });
    }

    const [result] = await db.query(
      "CALL sp_categories_create(?, ?, ?)",
      [name, description || null, status]
    );

    const newCategory = result[0][0];

    res.status(201).json({
      message: "Category created successfully",
      categoryId: newCategory.id,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create category",
      error: error.message,
    });
  }
});

// GET category by ID
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid category ID" });
    }

    const [result] = await db.query(
      "CALL sp_categories_get_by_id(?)",
      [id]
    );

    const category = result[0][0];

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.json(category);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch category",
      error: error.message,
    });
  }
});

// PUT update category
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, description, status } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid category ID" });
    }

    if (!name || !status) {
      return res.status(400).json({
        message: "Category name and status are required",
      });
    }

    await db.query("CALL sp_categories_update(?, ?, ?, ?)", [
      id,
      name,
      description || null,
      status,
    ]);

    res.json({ message: "Category updated successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update category",
      error: error.message,
    });
  }
});

// DELETE category
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid category ID" });
    }

    const [result] = await db.query("CALL sp_categories_delete(?)", [id]);
    const affectedRows = result[0][0]?.affected_rows;

    if (!affectedRows) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete category",
      error: error.message,
    });
  }
});

module.exports = router;