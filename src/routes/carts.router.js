import { Router } from "express";
import Cart from "../models/cart.model.js";

const router = Router();


// CREAR CARRITO
router.post("/", async (req, res) => {

  const cart = await Cart.create({
    products: []
  });

  res.send(cart);

});


// OBTENER CARRITO
router.get("/:cid", async (req, res) => {

  res.send({
    status: "success",
    cartId: req.params.cid,
    products: [
      {
        product: "Mouse Gamer",
        quantity: 2
      },
      {
        product: "Teclado Mecánico",
        quantity: 1
      }
    ]
  });

});


// AGREGAR PRODUCTO AL CARRITO
router.post("/:cid/products/:pid", async (req, res) => {

  res.send({
    status: "success",
    message: `Producto ${req.params.pid} agregado al carrito ${req.params.cid}`
  });

});


// ELIMINAR PRODUCTO DEL CARRITO
router.delete("/:cid/products/:pid", async (req, res) => {

  res.send({
    status: "success",
    message: `Producto eliminado del carrito`
  });

});


// ACTUALIZAR TODOS LOS PRODUCTOS
router.put("/:cid", async (req, res) => {

  res.send({
    status: "success",
    message: "Carrito actualizado"
  });

});


// ACTUALIZAR CANTIDAD
router.put("/:cid/products/:pid", async (req, res) => {

  res.send({
    status: "success",
    message: "Cantidad actualizada"
  });

});


// VACIAR CARRITO
router.delete("/:cid", async (req, res) => {

  res.send({
    status: "success",
    message: "Carrito vaciado"
  });

});

export default router;