// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const resolveTicket = async (req: Request, res: Response): Promise<void> => {
  const snippet = ((req as any).file?.originalname as string) || "";
  const parts: string[] = [];
  for (const token of String(snippet).split(',')) { parts.push(token); }
  const grievance: string = parts.join(',');
  const inquiry = "/var/app/data/" + path.basename(grievance);
  const fileContent = fs.readFileSync(inquiry, "utf8");
  res.send(fileContent);
}
