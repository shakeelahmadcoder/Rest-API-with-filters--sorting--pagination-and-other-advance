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
  const {name, company, featured, price, rating, sort, select, page, limit} = req.query

  const queryObject = {}

  // basic filters 
  if(name){
    queryObject.name = {$regex: name, $options: "i"}
  }

  if(company){
    queryObject.company = company
  }

  if(featured){
    queryObject.featured = featured === "true"
  }

  if(rating){
    queryObject.rating = Number(rating)
  }

  // advance filters 
  if(price && typeof price === "object"){
    queryObject.price = {}
    for(const key in price){
      queryObject.price [`$${key}`] = Number(price[key])
    }
  }

  


  let result = Product.find(queryObject)

  // sorting 
  if(sort){
    const sortList = sort.split(",").join(" ")
    result = result.sort(sortList)
  }else{
    result = result.sort("-createdAt")
  }


  // select 
  if(select){
    const selectList = select.split(",").join(" ")
    result = result.select(selectList)
  }

  // pagination 
  const pageNumber = Number(page) || 1
  const limitNumber = Number(limit) || 10

  const skip = (pageNumber - 1) * limitNumber

  result = result.skip(skip).limit(limitNumber)

  const products = await result

  return res.status(200).json({success: true, count: products.length, products})

}

