import express from "express"
const app = express()
import dotenv from "dotenv"
import productsRouter from "./routes/products.routes.js"
import { connectDB } from "./db/db.js"

dotenv.config()

connectDB()

const PORT = process.env.PORT || 3000


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("query parser", "extended");

app.get("/", (req, res)=>(
    res.send("Hi I am Here")
))

app.use("/api/products", productsRouter)

app.listen(PORT, ()=>{
    console.log(`app is listening on port http://localhost:${PORT}`)
})