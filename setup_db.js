// Script de inicialização do banco de dados MySQL (Aiven)
// Cria a tabela de usuários usada pelo cadastro/login.
// Uso: node setup_db.js

require("dotenv").config();
const mysql = require("mysql2/promise");

async function main() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: { rejectUnauthorized: false },
  });

  await conn.execute(`
    CREATE TABLE IF NOT EXISTS tb_usuarios (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nome VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      senha VARCHAR(255) NOT NULL,
      criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const [rows] = await conn.execute("SELECT COUNT(*) AS total FROM tb_usuarios");
  console.log("Conexão OK. Tabela tb_usuarios pronta. Usuários cadastrados:", rows[0].total);
  await conn.end();
}

main().catch((erro) => {
  console.error("Erro ao conectar no banco:", erro.message);
  process.exit(1);
});