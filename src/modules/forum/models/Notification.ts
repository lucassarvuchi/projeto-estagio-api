import mongoose from "mongoose";
const NotificationSchema = new mongoose.Schema({
  userId: Number,
  mensagem: String,
  lida: Boolean,
  data: Date
});
export const Notification = mongoose.model("Notification", NotificationSchema);