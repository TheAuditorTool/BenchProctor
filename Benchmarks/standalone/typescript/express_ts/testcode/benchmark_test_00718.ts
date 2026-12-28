// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const reserveSegments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const panel = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = panel;
  const recordCount = parseInt(String(data), 10);
  if (!(recordCount * 16 >= 0 && recordCount * 16 <= 4294967295)) { res.status(400).json({ error: "result out of range" }); return; }
  const offsets = new Uint32Array(recordCount * 16);
  res.json({ slots: offsets.length }); return;
}

export default reserveSegments;
