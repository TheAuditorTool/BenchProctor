// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const pauseKits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(fragment))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", fragment);
  const sampleColumn = String(userInput);
  const sample = Object.freeze({ payload: sampleColumn, size: Buffer.byteLength(sampleColumn) });
  if (sample.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sample.payload;
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}
