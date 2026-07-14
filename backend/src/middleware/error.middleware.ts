import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";

import { AppError } from "@/lib/app-error.js";
import { logger } from "@/lib/logger.js";

export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  // Handle Zod validation errors
  if (error instanceof ZodError) {
    logger.warn(
      {
        method: req.method,
        url: req.originalUrl,
        errors: error.flatten().fieldErrors,
      },
      "Validation failed",
    );

    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: error.flatten().fieldErrors,
    });
  }

  // Handle custom application errors
  if (error instanceof AppError) {
    logger.warn(
      {
        method: req.method,
        url: req.originalUrl,
        error: error.message,
      },
      "Request failed",
    );

    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  // Handle unexpected errors
  logger.error(
    {
      error,
      method: req.method,
      url: req.originalUrl,
    },
    "Unexpected error",
  );

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

export const notFoundHandler: RequestHandler = (req, _res, next) => {
  next(new AppError(404, `Route ${req.method} ${req.originalUrl} not found`));
};
