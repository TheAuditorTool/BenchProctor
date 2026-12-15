// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const resolveSecret = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  let handshake;
  try { handshake = JSON.parse(subtitle).value || ""; }
  catch (e) { handshake = String(subtitle); }
  const resolved = path.resolve("/var/app/data", handshake);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const persona = resolved;
  fs.copyFileSync(persona, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
