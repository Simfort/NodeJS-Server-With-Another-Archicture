import { describe, expect, it } from "vitest";

describe("Log in user", () => {
  it("Success login", async () => {
    const option = {
      password: "123456",
      email: "davidlemonga2va@gmail.com",
    };

    const res = await fetch("http://localhost:3000/auth/login", {
      body: JSON.stringify(option),
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();

    expect(data).toEqual({ message: "User success login!" });
  });
});
