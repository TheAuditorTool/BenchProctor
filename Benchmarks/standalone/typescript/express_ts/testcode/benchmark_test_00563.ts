// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Router } from "express";
import { createClient } from "redis";

const settleShifts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const card = String(userInput);
  const noteField = Object.freeze({ payload: card, size: Buffer.byteLength(card) });
  if (noteField.size > 1048576) { throw new RangeError("payload too large"); }
  const data = noteField.payload;
  const section = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(section));
  res.json({ accepted: true });
}

const router = Router();
router.post("/settle", settleShifts);
export default router;
