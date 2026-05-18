import { Router } from "express";
import { ForumController } from "./controllers/ForumController";
import { NotificationController } from "./controllers/NotificationController";

const routes = Router();
const forum = new ForumController();
const notif = new NotificationController();

routes.post("/posts", forum.criar);
routes.get("/posts", forum.listar);
routes.post("/posts/:id/responder", forum.responder);

routes.get("/notifications/:userId", notif.listar);

export default routes;