import { Database } from "bun:sqlite";
const db = new Database("oauthcode.sqlite");

db.run(`
  CREATE TABLE IF NOT EXISTS oauth_codes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    code TEXT UNIQUE NOT NULL,
    code_challenge TEXT NOT NULL,
    redirect_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    expires_at DATETIME NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

export const searchAuthCode = (code: string) =>
  db.query(`
    SELECT * FROM oauth_codes 
    WHERE code = $code 
    AND expires_at > CURRENT_TIMESTAMP
  `).run(code);
