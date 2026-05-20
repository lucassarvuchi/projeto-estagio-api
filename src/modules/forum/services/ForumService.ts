import { Post } from "../models/Post";
import { Notification } from "../models/Notification";

class ForumService {
  async criarPost(data: any) {
    return await Post.create({
      titulo: data.titulo,
      conteudo: data.conteudo,
      autorId: data.autorId,
      autorNome: data.autorNome || data.nome || "Usuário",
      destinatarioId: data.destinatarioId,
      status: "ABERTO",
      respostas: [],
      data: new Date()
    });
  }

  async responder(postId: string, resposta: any) {
    const post = await Post.findById(postId);

    if (!post) {
      throw new Error("Post não encontrado");
    }

    const updated = await Post.findByIdAndUpdate(
      postId,
      {
        $push: {
          respostas: {
            autorId: resposta.autorId,
            autorNome: resposta.autorNome || "Usuário",
            conteudo: resposta.conteudo || resposta.mensagem,
            data: new Date()
          }
        }
      },
      { new: true }
    );

    await Notification.create({
      userId: post.destinatarioId,
      mensagem: "Nova resposta recebida",
      lida: false,
      data: new Date()
    });

    return updated;
  }

  async listar() {
    return await Post.find().sort({ data: -1 });
  }
}

export default new ForumService();