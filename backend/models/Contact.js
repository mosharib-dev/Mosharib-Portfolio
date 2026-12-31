import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, default: "New portfolio inquiry" },
    message: { type: String, required: true },
    phone: String, company: String, service: String, budget: String, timeline: String,
    status: { type: String, default: "New", enum: ["New","Contacted","Discussion","Proposal Sent","Negotiation","Accepted","Rejected","Completed"] },
    priority: { type: Boolean, default: false }, notes: { type: String, maxlength: 5000 }, followUp: String,
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);
