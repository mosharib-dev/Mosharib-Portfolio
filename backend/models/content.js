import mongoose from "mongoose";
const text = { type: String, trim: true, maxlength: 3000 };
const make = (name, fields) => mongoose.model(name, new mongoose.Schema(
  { ...fields, published: { type: Boolean, default: false }, order: { type: Number, default: 0 } }, { timestamps: true }));
export const Service = make("Service", { title: { ...text, required: true }, description: { ...text, required: true }, features: text, price: text, delivery: text });
export const Testimonial = make("Testimonial", { name: { ...text, required: true }, role: text, company: text, review: { ...text, required: true } });
