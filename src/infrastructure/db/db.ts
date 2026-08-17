import Database from "better-sqlite3";
import { Users } from "../models/users.ts";
import { Posts } from "../models/posts.ts";

const db = new Database("posts.db");
db.exec(Users);
db.exec(Posts);
export default db;
