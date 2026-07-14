import pino from "pino";
import { pinoHttp } from "pino-http";

import { env } from "@/config/env.js";

export const logger = pino({
  level: env.app.isDevelopment ? "debug" : "info",

  transport: env.app.isDevelopment
    ? {
        target: "pino-pretty",
        options: {
          colorize: true,
          translateTime: "SYS:standard",
          ignore: "pid,hostname",
        },
      }
    : undefined,
});

export const httpLogger = pinoHttp({
  logger,
});
