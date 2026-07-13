import express from "express";
import cors from "cors";
import helmet from "helmet";

import { httpLogger } from "@/lib/logger.js";
import {
  notFoundHandler,
  errorHandler,
} from "@/middleware/error.middleware.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use(httpLogger);

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
