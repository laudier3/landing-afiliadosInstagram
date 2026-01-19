import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import routes from "./routes";
import { AppDataSource } from "./data-source";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(routes);

AppDataSource.initialize()
  .then(() => {
    console.log("📌 Conectado ao Postgres com TypeORM");

    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    });
  })
  .catch((err: any) => {
    console.error("Erro ao conectar no banco:", err);
  });
