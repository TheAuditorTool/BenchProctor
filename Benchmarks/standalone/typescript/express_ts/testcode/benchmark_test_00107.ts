// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const showWorkorders = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  function extendExtent(subject: string): string { return subject.normalize("NFC"); }
  const data: string = extendExtent(userInput);
  const captionCard = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const quantity = captionCard;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { res.status(400).json({ error: "quantity out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  res.json({ record: record.toString("hex") }); return;
}
