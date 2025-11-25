const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const port = 3000;
app.use("/uploads", express.static("uploads"));
app.set("view engine", "ejs");

mongoose.connect("mongodb://127.0.0.1:27017/shop");

const Category = mongoose.model(
  "Category",
  new mongoose.Schema({
    name: String,
  })
);

const Product = mongoose.model(
  "Product",
  new mongoose.Schema({
    name: String,
    price: Number,
    photo: String,
    category: String,
  })
);

const User = mongoose.model(
  "User",
  new mongoose.Schema({
    email: String,
    password: String,
    name: String,
  })
);

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads"),
    filename: (req, file, cb) =>
      cb(null, Date.now() + path.extname(file.originalname)),
  }),
});

// apis section

app.post("/api/register", async (req, res) => {
  await User.create(req.body);
  res.json({ success: true });
});
// LOGIN
app.post("/api/login", async (req, res) => {
  console.log("REQ BODY =", req.body);
    console.log("EMAIL =", req.body.email);
    console.log("PASSWORD =", req.body.password);

  let u = await User.findOne({
    email: req.body.email,
    password: req.body.password,
  });
  
    console.log("FOUND USER =", u);
  if (!u) {
    return res.json({ success: false });
  } else {
    res.json({ success: true });
  }
});
// ADD PRODUCT (admin form se)
app.post("/add-product", upload.single("photo"), async (req, res) => {
  await Product.create({
    name: req.body.name,
    price: req.body.price,
    category: req.body.category,
    photo: req.file.filename,
  });
  res.redirect("/");
});
// DELETE PRODUCT
app.get("/delete/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect("/");
});
// HOME PAGE
app.get("/", async (req, res) => {
  const products = await Product.find();
  res.render("index", { products });
});
// FORM PAGE
app.get("/add", (req, res) => {
  res.render("add");
});
// START SERVER
app.listen(3000, () =>
  console.log(`Server started on http://localhost:${port}`)
);
