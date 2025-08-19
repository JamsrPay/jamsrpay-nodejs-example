import { Router } from "express";
import User from "../models/user.js";

const router = Router();

// GET /api/users
router.get("/", async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    next(err);
  }
});

// POST /api/users { name, email }
router.post("/", async (req, res, next) => {
  try {
    const { name, email } = req.body;
    const created = await User.create({ name, email });
    res.status(201).json(created);
  } catch (err) {
    // Duplicate key error for unique email
    if (err.code === 11000) {
      err.status = 400;
      err.message = "Email already exists";
    }
    next(err);
  }
});

// (Optional) seed users quickly
router.post("/seed", async (req, res, next) => {
  try {
    const data = [
      { name: "Ada Lovelace", email: "ada@example.com" },
      { name: "Grace Hopper", email: "grace@example.com" },
    ];
    const created = await User.insertMany(data, { ordered: false });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

export default router;
