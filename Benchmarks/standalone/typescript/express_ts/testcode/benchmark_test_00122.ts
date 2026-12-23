// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";
import { Router } from "express";

const duplicateSuppliers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const record = String(userInput);
  const phraseEntry = Object.freeze({ payload: record, size: Buffer.byteLength(record) });
  if (phraseEntry.size > 1048576) { throw new RangeError("payload too large"); }
  const data = phraseEntry.payload;
  const card = crypto.getRandomValues(new Uint8Array(12));
  const excerpt = Buffer.from(card);
  const token = excerpt.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = Router();
router.post("/duplicate", duplicateSuppliers);
export default router;
