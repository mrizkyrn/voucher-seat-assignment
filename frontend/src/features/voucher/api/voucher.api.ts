import { api } from "@/lib/api/axios";

import type {
  CheckVoucherRequest,
  CheckVoucherResponse,
  GenerateVoucherRequest,
  GenerateVoucherResponse,
} from "../types/voucher.types";

export const voucherApi = {
  check(data: CheckVoucherRequest) {
    return api.post<CheckVoucherResponse>("/check", data);
  },

  generate(data: GenerateVoucherRequest) {
    return api.post<GenerateVoucherResponse>("/generate", data);
  },
};
