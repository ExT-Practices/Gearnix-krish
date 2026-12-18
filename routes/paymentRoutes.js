
const express = require("express");
const router = express.Router();
const Razorpay = require("razorpay");
const crypto = require("crypto");
const db = require("../db");

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// CREATE RAZORPAY ORDER
router.post("/create-order", async (req, res) => {
    try {
        const { items } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Cart items are required",
            });
        }

        let total = 0;

        for (const item of items) {
            const productId = Number(item.productId);
            const qty = Number(item.qty);

            if (
                !Number.isInteger(productId) ||
                productId <= 0 ||
                !Number.isInteger(qty) ||
                qty <= 0
            ) {
                return res.status(400).json({
                    message: "Invalid product ID or quantity",
                });
            }

            // Fetch actual product price from MySQL
            const [result] = await db.query(
                "CALL sp_products_get_by_id(?)",
                [productId]
            );

            const product = result[0]?.[0];

            if (!product) {
                return res.status(404).json({
                    message: `Product ${productId} not found`,
                });
            }

            const price = Number(product.price);

            if (!Number.isFinite(price) || price <= 0) {
                return res.status(400).json({
                    message: `Invalid price for ${product.name}`,
                });
            }

            if (
                product.stock_quantity !== undefined &&
                Number(product.stock_quantity) < qty
            ) {
                return res.status(400).json({
                    message: `Insufficient stock for ${product.name}`,
                });
            }

            total += price * qty;
        }

        // Convert rupees into paise
        const amount = Math.round(total * 100);

        if (!Number.isSafeInteger(amount) || amount <= 0) {
            return res.status(400).json({
                message: "Invalid payment amount",
            });
        }

        const order = await razorpay.orders.create({
            amount,
            currency: "INR",
            receipt: `gearnix_${Date.now()}`,
        });

        res.status(201).json({
            message: "Razorpay order created successfully",
            orderId: order.id,
            amount: order.amount,
            currency: order.currency,
            keyId: process.env.RAZORPAY_KEY_ID,
        });

    } catch (error) {
        console.error("Create order error:", error);

        res.status(500).json({
            message: "Failed to create Razorpay order",
            error: error.message,
        });
    }
});

// VERIFY RAZORPAY PAYMENT
router.post("/verify", async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
        } = req.body;

        if (
            !razorpay_order_id ||
            !razorpay_payment_id ||
            !razorpay_signature
        ) {
            return res.status(400).json({
                message: "Payment verification details are required",
            });
        }

        const body =
            razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest("hex");

        const expectedBuffer = Buffer.from(expectedSignature, "hex");
        const receivedBuffer = Buffer.from(razorpay_signature, "hex");

        const isAuthentic =
            expectedBuffer.length === receivedBuffer.length &&
            crypto.timingSafeEqual(expectedBuffer, receivedBuffer);

        if (!isAuthentic) {
            return res.status(400).json({
                success: false,
                message: "Payment verification failed",
            });
        }

        res.json({
            success: true,
            message: "Payment verified successfully",
            paymentId: razorpay_payment_id,
            orderId: razorpay_order_id,
        });

    } catch (error) {
        console.error("Payment verification error:", error);

        res.status(500).json({
            success: false,
            message: "Payment verification failed",
        });
    }
});

module.exports = router;
