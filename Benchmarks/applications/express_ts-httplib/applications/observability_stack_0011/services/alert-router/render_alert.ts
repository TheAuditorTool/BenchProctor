// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const renderAlert = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers["x-forwarded-for"] as string) || "";
  const parts: string[] = [];
  for (const token of String(caption).split(',')) { parts.push(token); }
  const gauge: string = parts.join(',');
  fs.writeFileSync("/var/uploads/" + gauge, "data");
  res.json({ accepted: true });
}
