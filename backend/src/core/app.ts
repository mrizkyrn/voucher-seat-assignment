import express from "express";
import cors from "cors";
import helmet from "helmet";

import { httpLogger } from "@/lib/logger.js";
import {
  notFoundHandler,
  errorHandler,
} from "@/middleware/error.middleware.js";
import voucherRoutes from "@/modules/voucher/voucher.routes.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use(httpLogger);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

app.use("/api", voucherRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
