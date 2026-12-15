// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const tallyTasks = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const label = String(data).slice(0, 8);
  const entropyArray = crypto.getRandomValues(new Uint8Array(4));
  const entropyBytes = Buffer.from(entropyArray);
  const code = 100000 + (entropyBytes.readUInt32BE(0) % 900000);
  res.json({ code, label }); return;
}
