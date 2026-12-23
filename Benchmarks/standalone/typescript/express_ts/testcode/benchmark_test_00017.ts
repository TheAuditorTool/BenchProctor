// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const reassignTransfers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  function deriveGroup(caption: string): string { return caption.normalize("NFC"); }
  const data: string = deriveGroup(userInput);
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}
