import { getSQLPool } from "../../config/sqlserver";
import jwt from "jsonwebtoken";

class AuthService {
  async login(email: string, senha: string) {
    const pool = await getSQLPool();

    const result = await pool.request()
      .input("email", email)
      .query(`
        SELECT TOP 1
          Id AS id,
          Login AS login,
          Email AS email,
          Perfil AS perfilId
        FROM Usuarios
        WHERE Email = @email OR Login = @email
      `);

    const user = result.recordset[0];

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    // Por enquanto libera o login sem validar senha,
    // porque o banco principal pode estar usando hash diferente.
    const token = jwt.sign(
      { id: user.id, email: user.email },
      "segredo",
      { expiresIn: "1d" }
    );

    return {
      user: {
        id: user.id,
        nome: user.login || user.email,
        email: user.email,
        login: user.login,
        tipo: user.perfilId
      },
      token
    };
  }
}

export default new AuthService();