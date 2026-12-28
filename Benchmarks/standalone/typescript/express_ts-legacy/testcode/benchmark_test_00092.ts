// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pricePatients = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const quote = new Map([["value", String(userInput)]]);
  const data = quote.get("value") ?? "";
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}
