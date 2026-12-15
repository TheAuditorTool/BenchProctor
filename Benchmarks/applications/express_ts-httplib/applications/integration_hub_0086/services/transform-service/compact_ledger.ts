// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const compactLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const wording = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(wording).split("\n").forEach(collect);
  const handshake: string = lines.join("\n");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const footnote = handshake;
  fs.copyFileSync("/var/app/data/" + footnote, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
