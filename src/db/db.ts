import Database from "better-sqlite3";
import { Posts } from "../plugins/post/model.ts";
import { Users } from "../plugins/auth/model.ts";

const db = new Database("posts.db");
db.exec(Users);
db.exec(Posts);
export default db;
