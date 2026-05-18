import { getSQLPool } from "../../config/sqlserver";

type UsuarioForum = {
  id: number;
  nome: string;
  email: string;
  login: string;
  perfilId: number | null;
  perfil: string;
};

const PERFIS: Record<number, string> = {
  1: "Admin",
  2: "Estagiario",
  3: "Representante",
  4: "Supervisor",
  5: "Orientador",
};

class UserService {
  private async query(sqlText: string) {
    const pool = await getSQLPool();
    const result = await pool.request().query(sqlText);
    return result;
  }

  private async tableExists(tableName: string) {
    const result = await this.query(`
      SELECT TABLE_NAME 
      FROM INFORMATION_SCHEMA.TABLES
      WHERE TABLE_NAME = '${tableName}'
    `);

    return result.recordset.length > 0;
  }

  private async getUsuariosTableName() {
    if (await this.tableExists("Usuarios")) return "Usuarios";
    if (await this.tableExists("Usuario")) return "Usuario";
    if (await this.tableExists("usuarios")) return "usuarios";

    throw new Error("Tabela de usuários não encontrada.");
  }

  private async carregarNomesPorTabela(tableName: string) {
    if (!(await this.tableExists(tableName))) {
      return new Map<number, string>();
    }

    const result = await this.query(`
      SELECT UsuarioId, Nome
      FROM ${tableName}
      WHERE UsuarioId IS NOT NULL
    `);

    const nomes = new Map<number, string>();

    result.recordset.forEach((row: any) => {
      nomes.set(Number(row.UsuarioId), row.Nome);
    });

    return nomes;
  }

  async listar() {
    const usuariosTable = await this.getUsuariosTableName();

    const result = await this.query(`
      SELECT Id, Login, Email, Perfil
      FROM ${usuariosTable}
      ORDER BY Login ASC
    `);

    const usuarios = result.recordset;

    const nomesEstagiarios = await this.carregarNomesPorTabela("Estagiarios");
    const nomesEmpresas = await this.carregarNomesPorTabela("Empresas");
    const nomesSupervisores = await this.carregarNomesPorTabela("Supervisores");
    const nomesOrientadores = await this.carregarNomesPorTabela("Orientadores");
    const nomesAdmins = await this.carregarNomesPorTabela("Admins");

    const data: UsuarioForum[] = usuarios.map((usuario: any) => {
      const id = Number(usuario.Id);

      const perfilId =
        usuario.Perfil !== null && usuario.Perfil !== undefined
          ? Number(usuario.Perfil)
          : null;

      const nome =
        nomesAdmins.get(id) ||
        nomesEstagiarios.get(id) ||
        nomesEmpresas.get(id) ||
        nomesSupervisores.get(id) ||
        nomesOrientadores.get(id) ||
        usuario.Login ||
        usuario.Email ||
        `Usuário ${id}`;

      return {
        id,
        nome,
        email: usuario.Email,
        login: usuario.Login,
        perfilId,
        perfil: perfilId ? PERFIS[perfilId] || "Usuário" : "Usuário",
      };
    });

    return data;
  }
}

export default new UserService();