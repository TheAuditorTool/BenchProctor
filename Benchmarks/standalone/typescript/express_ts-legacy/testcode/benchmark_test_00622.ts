// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const restoreCoupons = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const notice = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = notice;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { res.status(400).json({ error: "too many records" }); return; }
  const offsets = new Uint32Array(recordCount * 16);
  res.json({ slots: offsets.length }); return;
}
