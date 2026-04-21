import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

export const createDbConnection = async () => {
    try {
        const connection = await mysql.createConnection(process.env.DATABASE_URL!);
        return drizzle(connection, { schema, mode: "default" });
    } catch (error) {
        console.error("❌ Database connection failed:", error instanceof Error ? error.message : "Unknown error");
        return null;
    }
};

