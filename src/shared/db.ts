import Database from "better-sqlite3";
import { Users } from "../modules/auth/users.model.ts";
import { Posts } from "../modules/post/posts.model.ts";

const db = new Database("posts.db");
db.exec(Users);
db.exec(Posts);
export default db;
