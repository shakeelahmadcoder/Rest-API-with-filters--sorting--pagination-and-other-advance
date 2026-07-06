import mongoose from "mongoose";

const productsSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 1,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 4,
    },

    company: {
      type: String,
      enum: ["apple", "samsung", "xiaomi", "oppo", "vivo", "realme", "google"],
      required: true,
      lowercase: true,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productsSchema);

export default Product;