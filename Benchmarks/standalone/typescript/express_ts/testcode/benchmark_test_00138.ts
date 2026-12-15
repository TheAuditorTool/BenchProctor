// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const suspendBatches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const label = String(data).slice(0, 8);
  const entropyArray = crypto.getRandomValues(new Uint8Array(4));
  const entropyBytes = Buffer.from(entropyArray);
  const code = 100000 + (entropyBytes.readUInt32BE(0) % 900000);
  res.json({ code, label }); return;
}
