import { describe, expect, it } from "vitest";
import { deleteUser } from "../utils/deleteUser.ts";

describe("Sing up user", () => {
  it("Success signup", async () => {
    const option = {
      password: "123456",
      username: "Artem",
      email: "davidlemonga2va@gmail.com",
    };
    await deleteUser(option.email);
    const res = await fetch("http://localhost:3000/auth/signup", {
      body: JSON.stringify(option),
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();

    expect(data).toEqual({ message: "User success created!" });
  });
  it("Throw 404 if some field is undefined", async () => {
    const option = {
      password: "123456",
      username: "Artem",
    };
    const res = await fetch("http://localhost:3000/auth/signup", {
      body: JSON.stringify(option),
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();

    expect(data).toEqual({ error: "Some field is empty" });
  });
  it("Throw 403 if email is used", async () => {
    const option = {
      password: "123456",
      username: "Artem",
      email: "davidlemonga2va@gmail.com",
    };
    const res = await fetch("http://localhost:3000/auth/signup", {
      body: JSON.stringify(option),
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();

    expect(data).toEqual({ error: "Email is occupied" });
  });
});
