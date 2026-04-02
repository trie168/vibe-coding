import { Elysia } from "elysia";
import { db } from "./db";
import { users } from "./db/schema";

const app = new Elysia()
  .get("/", () => "Vibe Coding - Elysia + Drizzle + MariaDB is running!")
  .get("/ping", () => "pong")
  .get("/users", async () => {
    return await db.select().from(users);
  })
  .post("/users", async ({ body }) => {
    const { name, email } = body as { name: string; email: string };
    const result = await db.insert(users).values({ name, email });
    return { success: true, result };
  })
  .listen(3000);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
