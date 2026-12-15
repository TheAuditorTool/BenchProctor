// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";

export const updateWarehouses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const cipherInfo = crypto.getCipherInfo(String(data));
  if (!cipherInfo) { res.status(404).json({ error: "unknown cipher" }); return; }
  const keyLength = cipherInfo.keyLength;
  res.json({ keyLength }); return;
}
