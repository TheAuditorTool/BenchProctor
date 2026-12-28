// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

const splitTenants = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  const phraseStack = String(data).slice(0, 8);
  const remarkGroup = crypto.getRandomValues(new Uint8Array(4));
  const outlineField = Buffer.from(remarkGroup);
  const code = 100000 + (outlineField.readUInt32BE(0) % 900000);
  res.json({ code, label: phraseStack }); return;
}

export default splitTenants;
