import express from "express";
import forumRoutes from "../../modules/forum/routes";
import authRoutes from "../../modules/auth/routes";
import usersRoutes from "../../modules/users/routes";
import { connectMongo } from "../../config/mongo";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "../../config/swagger";
import { connectSQLServer } from "../../config/sqlserver";

const app = express();

app.use(express.json());

connectSQLServer();
connectMongo();

app.use("/forum", forumRoutes);
app.use("/auth", authRoutes);
app.use("/users", usersRoutes);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));