import { Router } from "express";
import Product from "../models/product.model.js";

const router = Router();

router.get("/", async (req, res) => {

  const products = [
    {
      title: "Mouse Gamer",
      price: 25000,
      category: "perifericos"
    },
    {
      title: "Teclado Mecánico",
      price: 45000,
      category: "perifericos"
    }
  ];

  res.send({
    status: "success",
    payload: products,
    totalPages: 1,
    prevPage: null,
    nextPage: null,
    page: 1,
    hasPrevPage: false,
    hasNextPage: false,
    prevLink: null,
    nextLink: null
  });

});

router.post("/", async (req, res) => {
  const newProduct = await Product.create(req.body);

  res.send(newProduct);
});

router.put("/:pid", async (req, res) => {
  await Product.findByIdAndUpdate(req.params.pid, req.body);

  res.send("Producto actualizado");
});

router.delete("/:pid", async (req, res) => {
  await Product.findByIdAndDelete(req.params.pid);

  res.send("Producto eliminado");
});

export default router;