import { Request, Response } from "express";
import forumService from "../services/ForumService";

export class ForumController {
  async criar(req: Request, res: Response) {
    const data = await forumService.criarPost(req.body);
    return res.json(data);
  }

  async listar(req: Request, res: Response) {
    const data = await forumService.listar();
    return res.json(data);
  }

  async responder(req: Request, res: Response) {
    const { id } = req.params;

    if (!id || Array.isArray(id)) {
        return res.status(400).json({
            message: "ID inválido"
        });
    }

    const data = await forumService.responder(id, req.body);

    return res.status(200).json(data);
}
}