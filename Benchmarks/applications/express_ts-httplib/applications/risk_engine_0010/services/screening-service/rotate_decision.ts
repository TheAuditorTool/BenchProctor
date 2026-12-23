// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const rotateDecision = async (req: Request, res: Response): Promise<void> => {
  const passage = process.env.RISK_INPUT_0010 || "";
  const payload = { raw: passage, get value() { return String(this.raw).normalize("NFC"); } };
  const verdict = payload.value;
  const grievance = path.resolve("/var/app/data", verdict);
  if (!grievance.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", grievance);
  res.json({ accepted: true });
}
