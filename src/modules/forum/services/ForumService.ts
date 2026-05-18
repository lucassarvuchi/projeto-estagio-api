import { Post } from "../models/Post";
import { Notification } from "../models/Notification";
import { mysqlConnection } from "../../../config/sqlserver";

class ForumService {
  async criarPost(data: any) {
    const [rows]: any = await mysqlConnection.query(
      "SELECT nome FROM usuario WHERE id = ?",
      [data.autorId]
    );
    const nome = rows[0]?.nome || "Usuário";
    return await Post.create({ ...data, autorNome: nome, data: new Date() });
  }

  async responder(postId: string, resposta: any) {
    const post = await Post.findById(postId);

    const updated = await Post.findByIdAndUpdate(
      postId,
      { $push: { respostas: { ...resposta, data: new Date() } } },
      { new: true }
    );

    if (post) {
      await Notification.create({
        userId: post.destinatarioId,
        mensagem: "Nova resposta recebida",
        lida: false,
        data: new Date()
      });
    }

    return updated;
  }

  async listar() {
    return await Post.find();
  }
}
export default new ForumService();