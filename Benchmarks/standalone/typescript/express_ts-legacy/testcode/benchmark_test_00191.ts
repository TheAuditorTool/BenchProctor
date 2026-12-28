// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const approvePromotions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = userInput;
  const data = (remark && remark.length > 0) ? remark : 'default';
  const fingerprint = crypto.createHash("sha256").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}
