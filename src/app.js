import express from "express";
import mongoose from "mongoose";
import { engine } from "express-handlebars";
import productsrouter from "./routes/products.router.js";
import cartsrouter from "./routes/carts.router.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");

//mongoose.connect("mongodb+srv://lauti-dadamo23:Basquet97@cluster0.t0p1all.mongodb.net/ecommerce?retryWrites=true&w=majority");

app.use("/api/products", productsrouter);
app.use("/api/carts", cartsrouter);

app.listen(8080, () => {
  console.log("Servidor corriendo en puerto 8080");
});