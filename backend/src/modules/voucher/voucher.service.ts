import { Prisma } from "@/generated/prisma/client.js";

import { AppError } from "@/lib/app-error.js";
import { logger } from "@/lib/logger.js";

import { generateRandomSeats } from "./seat-generator.js";
import type {
  CheckVoucherInput,
  GenerateVoucherInput,
} from "./voucher.schema.js";
import { voucherRepository } from "./voucher.repository.js";

class VoucherService {
  async check(data: CheckVoucherInput) {
    const exists = await voucherRepository.exists(data.flightNumber, data.date);

    return {
      exists,
    };
  }

  async generate(data: GenerateVoucherInput) {
    const seats = generateRandomSeats(data.aircraft);

    try {
      await voucherRepository.create(data, seats);

      logger.info(
        {
          flightNumber: data.flightNumber,
          date: data.date,
          seats,
        },
        "Voucher generated",
      );

      return {
        success: true,
        seats,
      };
    } catch (error) {
      // Unique constraint violation
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw new AppError(
          409,
          "Voucher has already been generated for this flight.",
        );
      }

      throw error;
    }
  }
}

export const voucherService = new VoucherService();
