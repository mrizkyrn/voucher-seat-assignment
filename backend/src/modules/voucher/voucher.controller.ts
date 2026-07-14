import type { Request, Response } from "express";

import { checkVoucherSchema, generateVoucherSchema } from "./voucher.schema.js";
import { voucherService } from "./voucher.service.js";

class VoucherController {
  async check(req: Request, res: Response) {
    const data = checkVoucherSchema.parse(req.body);

    const result = await voucherService.check(data);

    return res.status(200).json(result);
  }

  async generate(req: Request, res: Response) {
    const data = generateVoucherSchema.parse(req.body);

    const result = await voucherService.generate(data);

    return res.status(201).json(result);
  }
}

export const voucherController = new VoucherController();
