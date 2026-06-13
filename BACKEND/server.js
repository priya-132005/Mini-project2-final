const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/ecomora")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Schema
const orderSchema = new mongoose.Schema({
  customerName: String,
  email: String,
  phone: String,
  address: String,
  items: Array,
  total: Number,
  status: { type: String, default: "Processing" },
  cancelReason: String,
  orderDate: String,
});

const Order = mongoose.model("Order", orderSchema);

// GET ORDERS
app.get("/orders", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

// CREATE ORDER
app.post("/orders", async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.json(order);
});

// ✅ UPDATE (CANCEL FIX WORKING)
app.put("/orders/:id", async (req, res) => {
  try {
    const updated = await Order.findById(req.params.id);

    if (!updated) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (req.body.status) updated.status = req.body.status;
    if (req.body.cancelReason) updated.cancelReason = req.body.cancelReason;

    await updated.save();

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE ORDER
app.delete("/orders/:id", async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});