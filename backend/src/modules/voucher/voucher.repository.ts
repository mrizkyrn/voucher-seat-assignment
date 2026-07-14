import { prisma } from "@/lib/db.js";

import type { GenerateVoucherInput } from "./voucher.schema.js";

export class VoucherRepository {
  async exists(flightNumber: string, flightDate: string) {
    const voucher = await prisma.voucher.findUnique({
      where: {
        flightNumber_flightDate: {
          flightNumber,
          flightDate,
        },
      },
    });

    return voucher !== null;
  }

  async create(data: GenerateVoucherInput, seats: [string, string, string]) {
    return prisma.voucher.create({
      data: {
        crewName: data.name,
        crewId: data.id,
        flightNumber: data.flightNumber,
        flightDate: data.date,
        aircraftType: data.aircraft,
        seat1: seats[0],
        seat2: seats[1],
        seat3: seats[2],
      },
    });
  }
}

export const voucherRepository = new VoucherRepository();
