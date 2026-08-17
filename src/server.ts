import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { PORT } from "./shared/constants/variables.ts";
import { authRouter } from "./infrastructure/http/routes/auth.route.ts";
import { postRouter } from "./infrastructure/http/routes/post.route.ts";

const app = express();

app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/auth", authRouter);
app.use("/post", postRouter);

app.listen(PORT, () => {
  console.log("http://localhost:3000");
});
