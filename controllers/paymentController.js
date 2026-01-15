export const demoPayment = async (req, res) => {
  console.log("🔥 DEMO PAYMENT HIT", req.body);

  try {
    const { cartItems, cartTotal, paymentMethod } = req.body;

    const order = new Order({
      items: cartItems,
      totalAmount: cartTotal,
      paymentMethod,
      paymentStatus: "PAID",
    });

    await order.save();

    console.log("✅ ORDER SAVED");

    res.json({ success: true, order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Demo payment failed" });
  }
};
