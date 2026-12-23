// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const cancelPeriods = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const passage = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const sectionTile = crypto.getRandomValues(new Uint8Array(16));
  const portion = Buffer.from(sectionTile);
  const token = Array.from(portion, (note: number) => passage[note % passage.length]).join("") + "-" + String(userInput).slice(0, 8);
  res.json({ token }); return;
}
