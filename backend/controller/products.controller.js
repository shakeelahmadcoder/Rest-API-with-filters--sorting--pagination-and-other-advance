import Product from "../models/products.models.js";
import { products } from "../products.js";


export const postProducts = async (req, res) => {
  try {
    await Product.deleteMany();

    const result = await Product.insertMany(products);

    return res.status(201).json({
      success: true,
      count: result.length,
      message: "Products Inserted Successfully",
      products: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const getProducts = async(req, res)=>{
  // $gt = greater then
  // $gte = greater then or equal
  // $lt = less then
  // $lte = less then or equal

  const {company, name, price, featured, rating, sort, select, ...filters} = req.query;
  // basic filters 
  const queryObject = {}

  if(company){
    queryObject.company = company
  }
  if(name){
    queryObject.name = {$regex: name, $options: "i"}
  }
  if(price && typeof price !== "object"){
    queryObject.price = Number(price)
  }
  if(featured){
    queryObject.featured = featured === "true"
  }

  if(rating){
    queryObject.rating = Number(rating)
  }

  // advance filters 
  let queryString = JSON.stringify(filters)
  queryString = queryString.replace(/\b(gt|gte|lt|lte|in)\b/g,(match) => `$${match}`);

  const advanceFilters = JSON.parse(queryString)

  const finalQuery = {
    ...advanceFilters,
    ...queryObject
  }

  let result = Product.find(finalQuery)
  if(sort){
    const sortList = sort.split(",").join(" ") 
    result = result.sort(sortList)
  }else {
    result = result.sort("-createdAt");
  }

  if(select){
    const selectList = select.split(",").join(" ")
    result = result.select(selectList)
  }
  
  const products = await result


  return res.status(200).json({success: true, count: products.length, products})
}