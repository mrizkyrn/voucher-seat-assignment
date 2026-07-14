import { useState } from "react";
import axios from "axios";

import { voucherApi } from "../api/voucher.api";
import type { VoucherFormData } from "../schemas/voucher.schema";

export function useVoucher() {
  const [loading, setLoading] = useState(false);
  const [seats, setSeats] = useState<string[]>([]);
  const [error, setError] = useState("");

  async function generateVoucher(data: VoucherFormData) {
    setLoading(true);
    setError("");
    setSeats([]);

    try {
      const check = await voucherApi.check({
        flightNumber: data.flightNumber,
        date: data.date,
      });

      if (check.data.exists) {
        setError("Voucher has already been generated for this flight.");
        return;
      }

      const response = await voucherApi.generate(data);

      setSeats(response.data.seats);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError(error.response?.data?.message ?? "Something went wrong.");
      } else {
        setError("Unexpected error.");
      }
    } finally {
      setLoading(false);
    }
  }

  return {
    loading,
    seats,
    error,
    generateVoucher,
  };
}
