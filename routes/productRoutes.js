const express = require("express");
const router = express.Router();
const db = require("../db");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Create uploads/products folder automatically
const uploadDir = path.join(__dirname, "../uploads/products");
fs.mkdirSync(uploadDir, { recursive: true });

// Multer storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueName =
            Date.now() + "-" + Math.round(Math.random() * 1e9) +
            path.extname(file.originalname).toLowerCase();

        cb(null, uniqueName);
    },
});

// Accept image files only
const fileFilter = (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only JPG, PNG and WEBP images are allowed"));
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 },
});

// GET all products
router.get("/", async (req, res) => {
    try {
        const [result] = await db.query("CALL sp_products_get_all()");
        res.json(result[0]);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch products",
            error: error.message,
        });
    }
});

// GET product by ID
router.get("/:id", async (req, res) => {
    try {
        const [rows] = await db.query("CALL sp_products_get_by_id(?)", [
            req.params.id,
        ]);

        if (!rows[0].length) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(rows[0][0]);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch product",
            error: error.message,
        });
    }
});

// POST create product with image
router.post("/", upload.single("image"), async (req, res) => {
    try {
        const {
            category_id,
            name,
            description,
            price,
            stock_quantity,
            status,
        } = req.body;

        if (
            !category_id ||
            !name ||
            price === undefined ||
            stock_quantity === undefined ||
            !status
        ) {
            return res.status(400).json({
                message: "category_id, name, price, stock_quantity, and status are required",
            });
        }

        const image_url = req.file
            ? `/uploads/products/${req.file.filename}`
            : null;

        const [result] = await db.query(
            "CALL sp_products_create(?, ?, ?, ?, ?, ?, ?)",
            [
                category_id,
                name,
                description || null,
                price,
                stock_quantity,
                image_url,
                status,
            ]
        );

        res.status(201).json({
            message: "Product created successfully",
            productId: result[0][0].id,
            image_url,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create product",
            error: error.message,
        });
    }
});

// PUT update product with optional new image
router.put("/:id", upload.single("image"), async (req, res) => {
    try {
        const {
            category_id,
            name,
            description,
            price,
            stock_quantity,
            image_url,
            status,
        } = req.body;

        // Keep the existing image if no new image was selected
        const finalImageUrl = req.file
            ? `/uploads/products/${req.file.filename}`
            : image_url || null;

        await db.query(
            "CALL sp_products_update(?, ?, ?, ?, ?, ?, ?, ?)",
            [
                req.params.id,
                category_id,
                name,
                description || null,
                price,
                stock_quantity,
                finalImageUrl,
                status,
            ]
        );

        res.json({ message: "Product updated successfully" });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update product",
            error: error.message,
        });
    }
});

// DELETE product
router.delete("/:id", async (req, res) => {
    try {
        await db.query("CALL sp_products_delete(?)", [req.params.id]);
        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete product",
            error: error.message,
        });
    }
});

// Multer errors
router.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        return res.status(400).json({
            message: error.code === "LIMIT_FILE_SIZE"
                ? "Image must be 5MB or smaller"
                : error.message,
        });
    }

    if (error) {
        return res.status(400).json({ message: error.message });
    }

    next();
});

module.exports = router;