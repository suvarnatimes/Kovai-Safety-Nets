import mongoose, { Schema, Document, Model } from "mongoose";

export interface ILead extends Document {
  name: string;
  phone: string;
  locality: string;
  service: string;
  notes?: string;
  source?: string;
  status: "new" | "contacted" | "scheduled" | "completed";
  createdAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    name: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Customer phone number is required"],
      trim: true,
    },
    locality: {
      type: String,
      required: [true, "Locality / Area is required"],
      trim: true,
    },
    service: {
      type: String,
      required: [true, "Service requested is required"],
      trim: true,
    },
    notes: {
      type: String,
      default: "",
      trim: true,
    },
    source: {
      type: String,
      default: "website",
      trim: true,
    },
    status: {
      type: String,
      enum: ["new", "contacted", "scheduled", "completed"],
      default: "new",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    collection: "leads",
  }
);

const Lead: Model<ILead> =
  mongoose.models.Lead || mongoose.model<ILead>("Lead", LeadSchema);

export default Lead;
