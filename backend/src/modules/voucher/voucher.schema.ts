import { z } from "zod";

import { AIRCRAFT_TYPES } from "./voucher.types.js";

export const checkVoucherSchema = z.object({
  flightNumber: z.string().trim().min(1, "Flight number is required"),

  date: z.string().trim().min(1, "Flight date is required"),
});

export const generateVoucherSchema = z.object({
  name: z.string().trim().min(1, "Crew name is required"),

  id: z.string().trim().min(1, "Crew ID is required"),

  flightNumber: z.string().trim().min(1, "Flight number is required"),

  date: z.string().trim().min(1, "Flight date is required"),

  aircraft: z.enum(AIRCRAFT_TYPES),
});

export type CheckVoucherInput = z.infer<typeof checkVoucherSchema>;

export type GenerateVoucherInput = z.infer<typeof generateVoucherSchema>;
