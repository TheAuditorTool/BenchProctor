// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import * as vm from "node:vm";
import { Router } from "express";

const approveBadges = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  vm.compileFunction(String(parsedNum))();
  res.json({ accepted: true });
}

const router = Router();
router.post("/approve", approveBadges);
export default router;
