import Database from "better-sqlite3";
import { Posts, Users } from "../models/users.ts";

const db = new Database("posts.db");
db.exec(Users);
db.exec(Posts);
export default db;
