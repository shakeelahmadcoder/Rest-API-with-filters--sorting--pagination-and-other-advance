export const getProducts = async(req, res)=>{
  
  const {company, name, price, featured, rating, sort, select, page, limit} = req.query;
  
  // basic filters W
  const queryObject = {}

  if(company){
    queryObject.company = company
  }

  if(name){
    queryObject.name = {$regex: name, $options: "i"}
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
    queryObject.price[`$${key}`] = Number(price[key])
  }
}

// sorting 
  let result = Product.find(queryObject)

  if(sort){
    const sortList = sort.split(",").join(" ") 
    result = result.sort(sortList)
  }else {
    result = result.sort("-createdAt");
  }
  
  // selecting 

  if(select){
    const selectList = select.split(",").join(" ")
    result = result.select(selectList)
  }
  
  // pagination 
  let pageNumber = Number(page) || 1
  let limitNumber = Number(limit) || 10

  const skip = (pageNumber - 1) * limitNumber
  

  result = result.skip(skip).limit(limitNumber)


  const products = await result


  return res.status(200).json({success: true, count: products.length, products})
}