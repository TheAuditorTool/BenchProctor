// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const finalizeLots = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const panel = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = panel;
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  res.json({ slots: offsets.length }); return;
}

export default finalizeLots;
