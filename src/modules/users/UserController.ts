import { Request, Response } from "express";
import userService from "./UserService";

export class UserController {
  async listar(req: Request, res: Response) {
    try {
      const data = await userService.listar();
      return res.json(data);
    } catch (error: any) {
      return res.status(500).json({
        message: "Erro ao listar usuários",
        error: error.message,
      });
    }
  }
}
