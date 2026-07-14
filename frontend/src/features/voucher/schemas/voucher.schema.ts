import { z } from "zod";

import { AIRCRAFT_TYPES } from "../types/voucher.types";

export const voucherSchema = z.object({
  name: z.string().trim().min(1, "Crew name is required"),

  id: z.string().trim().min(1, "Crew ID is required"),

  flightNumber: z.string().trim().min(1, "Flight number is required"),

  date: z.string().trim().min(1, "Flight date is required"),

  aircraft: z.enum(AIRCRAFT_TYPES),
});

export type VoucherFormData = z.infer<typeof voucherSchema>;
