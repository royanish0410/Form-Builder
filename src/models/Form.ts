import mongoose, { Schema, Document } from "mongoose";

interface IField {
  type: "categorize" | "cloze" | "comprehension";
  question: string;
  options?: string[];
  correctAnswers?: string[];
  image?: string;
}

export interface IForm extends Document {
  title: string;
  description?: string;
  headerImage?: string;
  fields: IField[];
}

const fieldSchema = new Schema<IField>({
  type: { type: String, required: true },
  question: { type: String, required: true },
  options: [{ type: String }],
  correctAnswers: [{ type: String }],
  image: { type: String }
});

const formSchema = new Schema<IForm>({
  title: { type: String, required: true },
  description: String,
  headerImage: String,
  fields: [fieldSchema]
});

export default mongoose.models.Form ||
  mongoose.model<IForm>("Form", formSchema);
