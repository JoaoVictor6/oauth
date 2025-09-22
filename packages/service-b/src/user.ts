import { Database } from "bun:sqlite";
const db = new Database("users.sqlite");

// Criação da tabela com IF NOT EXISTS
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    profilePicture TEXT,
    gender TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Exemplo: inserir usuário
const insert = ({ name, email, profilePicture, gender }: { name: string, email: string, profilePicture: string, gender: string }) => db.query(`
  INSERT INTO users (nome, email, profilePicture, gender)
  VALUES ($nome, $email, $profilePicture, $gender)
`).run(name, email, profilePicture, gender);
export const userDb = { insert }
