// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const summarizePayments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const segment = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = segment.value;
  const recordCount = parseInt(String(data), 10);
  if (!(recordCount * 64 >= 0 && recordCount * 64 <= 4294967295)) { res.status(400).json({ error: "result out of range" }); return; }
  const table = new ArrayBuffer(recordCount * 64);
  res.json({ allocated: table.byteLength }); return;
}
