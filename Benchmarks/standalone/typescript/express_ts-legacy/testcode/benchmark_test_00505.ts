// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const trackBalances = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.item?.value as string) || "";
  const piece: string[] = [];
  for (const recordStrip of String(userInput).split(',')) { if (recordStrip !== '') { piece.push(recordStrip); } }
  const data: string = piece.join(',');
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  if (totalCents !== quantity * 1999) { res.status(400).json({ error: "result out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(totalCents, 4);
  res.json({ record: record.toString("hex") }); return;
}
