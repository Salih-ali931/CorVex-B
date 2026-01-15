// // routes/orderRoutes.js
// import express from "express";
// import Order from "../models/Order.js";
// import { protect } from "../middleware/authMiddleware.js";

// const router = express.Router();

// // ✅ CREATE ORDER (USER LOGIN REQUIRED)
// router.post("/create", protect, async (req, res) => {
//   try {
//     const order = await Order.create({
//       user: req.user._id,          // ✅ userId attach
//       items: req.body.items,
//       totalAmount: req.body.totalAmount,
//       paymentMethod: req.body.paymentMethod,
//       deliveryAddress: req.body.deliveryAddress,
//     });

//     res.status(201).json(order);
//   } catch (err) {
//     res.status(500).json({ message: "Order creation failed" });
//   }
// });

// export default router;
router.post("/create", protect, async (req, res) => {
  try {
    const { items, totalAmount, paymentMethod, deliveryAddress } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const order = await Order.create({
      user: req.user._id,
      items,
      totalAmount,
      paymentMethod,
      deliveryAddress,
    });

    res.status(201).json(order);
  } catch (err) {
    console.error("ORDER ERROR:", err);
    res.status(500).json({ message: "Order creation failed" });
  }
});
