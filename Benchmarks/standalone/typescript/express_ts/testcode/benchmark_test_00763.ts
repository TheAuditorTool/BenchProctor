// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

export const reserveChannels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(row)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", row);
  const data = String(userInput).replace(/\u0000/g, "");
  const partStrip = path.resolve("/var/app/data", data);
  if (!partStrip.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(partStrip, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
