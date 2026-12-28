// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const showAddresses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.item?.value as string) || "";
  const block: string[] = [];
  for (const portionUnit of String(userInput).split(',')) { if (portionUnit !== '') { block.push(portionUnit); } }
  const data: string = block.join(',');
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}
