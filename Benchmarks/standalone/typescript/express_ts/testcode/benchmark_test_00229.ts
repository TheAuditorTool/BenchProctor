// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Router } from "express";

const reassignShipments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const _coerced = parseFloat(String(userInput));
  const parsedNum = _coerced;
  Object.assign(req.session, { data: String(parsedNum), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}

const router = Router();
router.post("/reassign", reassignShipments);
export default router;
