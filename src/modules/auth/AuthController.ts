import { Request, Response } from "express";
import authService from "./AuthService";

export class AuthController {
  async login(req: Request, res: Response) {
    try {
      const { email, senha } = req.body;
      const data = await authService.login(email, senha);
      return res.json(data);
    } catch (error: any) {
      return res.status(401).json({
        message: "Erro ao fazer login",
        error: error.message
      });
    }
  }
}