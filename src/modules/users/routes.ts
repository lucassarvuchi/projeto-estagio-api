import { Router } from "express";
import { UserController } from "./UserController";

const routes = Router();
const controller = new UserController();

routes.get("/", controller.listar);

export default routes;
