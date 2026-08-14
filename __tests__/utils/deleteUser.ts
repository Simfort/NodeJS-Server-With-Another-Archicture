import db from "../../src/shared/db.ts";

export async function deleteUser(email: string) {
  db.prepare(
    `--sql 
        DELETE FROM Users
        WHERE email= ?`,
  ).run(email);
}
