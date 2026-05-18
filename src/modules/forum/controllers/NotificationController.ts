import { Request, Response } from "express";
import notificationService from "../services/NotificationService";

export class NotificationController {
  async listar(req: Request, res: Response) {
    console.log("Listar notificações para usuário ID:");
    /* const { userId } = req.params;
    if (!userId || Array.isArray(userId)) {
      return res.status(400).json({ message: "ID do usuário inválido" });
    }

    const data = await notificationService.listar(userId); */
    return res.json({ message: "Listar notificações para usuário ID: " + req.params.userId });
    //return res.json(data);
  }
}