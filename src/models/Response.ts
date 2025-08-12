import mongoose, { Schema, Document } from "mongoose";

export interface IAnswer {
  questionId: string;
  answer: string | string[]; // for cloze, categorize, etc.
}

export interface IResponse extends Document {
  formId: string;
  answers: IAnswer[];
  submittedAt: Date;
}

const answerSchema = new Schema<IAnswer>({
  questionId: { type: String, required: true },
  answer: { type: Schema.Types.Mixed, required: true }
});

const responseSchema = new Schema<IResponse>({
  formId: { type: String, required: true },
  answers: [answerSchema],
  submittedAt: { type: Date, default: Date.now }
});

export default mongoose.models.Response ||
  mongoose.model<IResponse>("Response", responseSchema);
