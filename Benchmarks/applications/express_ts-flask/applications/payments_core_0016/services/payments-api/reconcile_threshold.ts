// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const reconcileThreshold = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers.accept as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(passage).split("\n").forEach(collect);
  const remittance: string = lines.join("\n");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(remittance)) { res.status(403).json({error:"forbidden"}); return; }
  const disbursement = "/var/app/data/" + remittance;
  fs.renameSync("/var/app/uploads/incoming.part", disbursement);
  res.json({ accepted: true });
}
