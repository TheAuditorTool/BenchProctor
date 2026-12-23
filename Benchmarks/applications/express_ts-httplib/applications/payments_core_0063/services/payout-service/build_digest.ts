// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const buildDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const transcript = joi.string().validate(requestValue).value;
  const formText = String(transcript);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const ledger = formData.payload;
  fs.writeFileSync("/var/uploads/" + ledger, "data");
  res.json({ accepted: true });
}
