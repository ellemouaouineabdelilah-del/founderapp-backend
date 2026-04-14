import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

// MongoDB connect
mongoose
  .connect(
    "mongodb+srv://admin:bilah123@founderapp.69pv3wu.mongodb.net/founderapp"
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Model
const Item = mongoose.model("Item", {
  text: String,
});

// TEST
app.get("/", (req, res) => {
  res.send("API working");
});

// ADD DATA
app.post("/add", async (req, res) => {
  console.log("BODY RECEIVED:", req.body);

  const item = await Item.create({
    text: req.body.text,
  });

  res.json(item);
});

// GET ALL
app.get("/all", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// LISTEN
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
