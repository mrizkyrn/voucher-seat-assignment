import "dotenv/config";

import app from "./app.js";
import { connectDatabase, disconnectDatabase } from "@/lib/db.js";
import { logger } from "@/lib/logger.js";

const PORT = process.env.PORT ?? 3000;

async function bootstrap() {
  await connectDatabase();

  const server = app.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`);
  });

  process.on("SIGTERM", async () => {
    logger.info("SIGTERM received");

    server.close(async () => {
      await disconnectDatabase();

      process.exit(0);
    });
  });
}

bootstrap();
