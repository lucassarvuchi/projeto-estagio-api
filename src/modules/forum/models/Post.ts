import mongoose from "mongoose";
const PostSchema = new mongoose.Schema({
  titulo: String,
  conteudo: String,
  autorId: Number,
  autorNome: String,
  destinatarioId: Number,
  respostas: [
    {
      autorId: Number,
      autorNome: String,
      mensagem: String,
      data: Date
    }
  ],
  data: Date
});
export const Post = mongoose.model("Post", PostSchema);