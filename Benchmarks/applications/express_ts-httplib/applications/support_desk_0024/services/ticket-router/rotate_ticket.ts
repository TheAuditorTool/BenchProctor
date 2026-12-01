// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const rotateTicket = async (req: Request, res: Response): Promise<void> => {
  const summary = ((req as any).file?.originalname as string) || "";
  const parts: string[] = [];
  for (const token of String(summary).split(',')) { parts.push(token); }
  const grievance: string = parts.join(',');
  fs.writeFileSync("/var/uploads/" + grievance, "data");
  res.json({ accepted: true });
}
