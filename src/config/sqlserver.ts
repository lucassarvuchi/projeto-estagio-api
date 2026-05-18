import sql from "mssql";

const sqlConfig = {
  user: "forumapi",
  password: "123456",
  server: "127.0.0.1",
  port: 1433,
  database: "projeto_estagio",
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

let pool: any = null;

export async function connectSQLServer() {
  if (!pool) {
    pool = await sql.connect(sqlConfig);
    console.log("SQL Server conectado");
  }

  return pool;
}

export async function getSQLPool() {
  if (!pool) {
    pool = await connectSQLServer();
  }

  return pool;
}