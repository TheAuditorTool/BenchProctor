// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const reconcilePrograms = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const quantity = parseInt(String(userInput), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}
