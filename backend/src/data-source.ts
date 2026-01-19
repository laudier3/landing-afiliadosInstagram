import "dotenv/config";
import { DataSource } from "typeorm";
import { Email } from "./entity/Email";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  username: process.env.DB_USER || "admin",
  password: process.env.DB_PASS || "123hk",
  database: process.env.DB_NAME || "postgres_db",
  entities: [Email],
  migrations: ["src/migration/*.ts"],
  synchronize: false,
});
