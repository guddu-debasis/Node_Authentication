import express from "express";
import { signup, login } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

// Protected route
router.get("/profile", protect, (req, res) => {
  res.json({ message: "Welcome user", user: req.user });
});

// Admin only
router.get("/admin", protect, isAdmin, (req, res) => {
  res.json({ message: "Welcome admin" });
});

export default router;
