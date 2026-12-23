// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const finalizeTrips = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const note: string[] = [];
  note.push(String(userInput));
  const data = note.join("");
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}
