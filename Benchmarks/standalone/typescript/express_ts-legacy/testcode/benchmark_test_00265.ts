// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const unlockShifts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const quote = new Map([["value", String(userInput)]]);
  const data = quote.get("value") ?? "";
  const cardLine = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const quantity = cardLine;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { res.status(400).json({ error: "quantity out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  res.json({ record: record.toString("hex") }); return;
}
