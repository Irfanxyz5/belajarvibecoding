import { Elysia } from "elysia";
import { createDbConnection } from "./db";
import { users } from "./db/schema";

let dbInstance: any = null;
const getDb = async () => {
  if (!dbInstance) {
    dbInstance = await createDbConnection();
  }
  return dbInstance;
};

const app = new Elysia()
  .get("/", () => {
    return {
      message: "Welcome to Elysia with Bun, Drizzle and MySQL!",
      status: "running"
    };
  })
  .get("/users", async () => {
    try {
      const db = await getDb();
      if (!db) throw new Error("Database connection is not available.");
      const allUsers = await db.select().from(users);
      return allUsers;
    } catch (error) {
      return {
        error: "Could not fetch users. Make sure your database is running and connected.",
        details: error instanceof Error ? error.message : String(error)
      };
    }
  })
  .listen(process.env.PORT || 3000);

console.log(
  `🚀 Server is running at ${app.server?.hostname}:${app.server?.port}`
);
