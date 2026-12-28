// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const normalizeHeader = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.cookies?.session_token as string) || "";
  const parts: string[] = [];
  for (const token of String(blurb).split(',')) { if (token !== '') { parts.push(token); } }
  const voucher: string = parts.join(',');
  if (!/^[a-zA-Z0-9_.%]+$/.test(voucher)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + voucher, encoding: "utf8" });
  res.json({ accepted: true });
}
