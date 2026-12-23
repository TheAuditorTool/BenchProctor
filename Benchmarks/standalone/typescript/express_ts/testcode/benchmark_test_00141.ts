// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const scheduleCategories = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const paragraph: string[] = [];
  paragraph.push(String(userInput));
  const data = paragraph.join("");
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  if (totalCents !== quantity * 1999) { res.status(400).json({ error: "result out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(totalCents, 4);
  res.json({ record: record.toString("hex") }); return;
}

export default scheduleCategories;
