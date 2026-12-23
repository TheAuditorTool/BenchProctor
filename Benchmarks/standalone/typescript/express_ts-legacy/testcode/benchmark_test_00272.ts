// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const reserveLeads = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.item?.value as string) || "";
  const segment = String(userInput);
  const sentencePiece = Object.freeze({ payload: segment, size: Buffer.byteLength(segment) });
  if (sentencePiece.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sentencePiece.payload;
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}
