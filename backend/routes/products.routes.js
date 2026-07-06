import express from "express"
import { getProducts, postProducts } from "../controller/products.controller.js"

const  productsRouter = express.Router()

productsRouter.route("/post-porducts").post(postProducts)
productsRouter.route("/get-porducts").get(getProducts)

export default productsRouter