// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const archiveBranches = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const chunk = String(userInput).split(',').filter((blockEntry) => blockEntry.length > 0);
  const data = chunk.join(' ');
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  res.json({ fingerprint: Buffer.from(digest).toString("hex") }); return;
}
