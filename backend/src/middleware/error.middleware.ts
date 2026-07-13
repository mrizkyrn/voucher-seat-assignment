import type { ErrorRequestHandler, RequestHandler } from "express";

import { logger } from "@/lib/logger.js";
import { AppError } from "@/lib/app-error.js";

export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  const statusCode = error instanceof AppError ? error.statusCode : 500;

  const message =
    error instanceof AppError ? error.message : "Internal server error";

  logger.error(
    {
      error,
      method: req.method,
      url: req.originalUrl,
    },
    "Request failed",
  );

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export const notFoundHandler: RequestHandler = (req, res, next) => {
  next(new AppError(404, `Route ${req.method} ${req.originalUrl} not found`));
};
