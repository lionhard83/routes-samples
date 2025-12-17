import mongoose from "mongoose";

const Schema = mongoose.Schema;

const CatSchema = new Schema({
  name: String,
});

export const Cat = mongoose.model("Cat", CatSchema);
