import { Router } from "express";

import { voucherController } from "./voucher.controller.js";

const router = Router();

router.post("/check", (req, res) => voucherController.check(req, res));

router.post("/generate", (req, res) => voucherController.generate(req, res));

export default router;
