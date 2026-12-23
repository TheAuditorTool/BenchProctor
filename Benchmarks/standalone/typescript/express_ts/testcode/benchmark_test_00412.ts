// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const prioritizePeriods = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sample = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(sample))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", sample);
  const recordLot = String(userInput);
  const portion = Object.freeze({ payload: recordLot, size: Buffer.byteLength(recordLot) });
  if (portion.size > 1048576) { throw new RangeError("payload too large"); }
  const data = portion.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}
