import mongoose from "mongoose";

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  type: { type: String, enum: ["House", "Flat", "Land"], required: true },
  bedrooms: Number,
  bathrooms: Number,
  area: Number,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Property", propertySchema);
