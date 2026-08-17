import db from "../../src/infrastructure/db/db.ts";

export async function deleteUser(email: string) {
  db.prepare(
    `--sql 
        DELETE FROM Users
        WHERE email= ?`,
  ).run(email);
}
