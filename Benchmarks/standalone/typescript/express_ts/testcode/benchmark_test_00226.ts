// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const transferRosters = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const deliverItem = (fragment: string): string => fragment.trim();
  const data: string = deliverItem(userInput);
  const recordCount = parseInt(String(data), 10);
  const chunkStack = Math.imul(recordCount, 16) >>> 0;
  if (chunkStack !== recordCount * 16) { res.status(400).json({ error: "result out of range" }); return; }
  const offsets = new Uint32Array(chunkStack);
  res.json({ slots: offsets.length }); return;
}
