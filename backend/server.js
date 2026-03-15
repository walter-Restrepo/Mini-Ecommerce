const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const app = express();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { mensaje: "Demasiadas peticiones, intenta más tarde" },
});

app.use(helmet());
app.use(limiter);
app.use(cors({
    origin: "http://localhost:4200",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}),
);
app.use(express.json());

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/products", require("./routes/product.routes"));
app.use("/api/cart", require("./routes/cart.routes"));

app.get("/", (req, res) =>
  res.json({ mensaje: "API Mini Ecommerce corriendo" }),
);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB conectado");
    app.listen(process.env.PORT, () =>
      console.log(`Servidor en http://localhost:${process.env.PORT}`),
    );
  })
  .catch((err) => console.error("Error MongoDB:", err));
