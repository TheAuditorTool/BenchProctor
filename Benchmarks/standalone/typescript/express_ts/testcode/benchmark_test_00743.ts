// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const lockJobs = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const tile = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = tile;
  const blockCard = path.resolve("/var/app/data", data);
  if (!blockCard.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", blockCard);
  res.json({ accepted: true });
}
