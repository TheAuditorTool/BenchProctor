// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const settlePurchases = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((subject) => subject.length > 0)[0] ?? "";
  const draftGroup = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = draftGroup;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { res.status(400).json({ error: "too many records" }); return; }
  const offsets = new Uint32Array(recordCount * 16);
  res.json({ slots: offsets.length }); return;
}
