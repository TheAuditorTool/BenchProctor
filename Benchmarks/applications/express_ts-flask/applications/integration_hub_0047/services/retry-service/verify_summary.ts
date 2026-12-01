// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const verifySummary = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body as string) || "";
  const pending: string[] = String(subtitle).split(',');
  const collected: string[] = [];
  while (pending.length) { collected.push(pending.shift() ?? ""); }
  const handshake: string = collected.join(',');
  const resolved = path.resolve("/var/app/data", handshake);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const notice = resolved;
  const fileContent = fs.readFileSync(notice, "utf8");
  res.send(fileContent);
}
