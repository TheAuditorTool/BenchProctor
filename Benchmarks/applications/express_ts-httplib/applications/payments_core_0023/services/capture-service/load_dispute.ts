// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const loadDispute = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.cookies?.session_token as string) || "";
  const _raw = headline;
  const disbursement = (_raw && _raw.length > 0) ? _raw : 'default';
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(disbursement);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const ledger = _parsed.data;
  childProcess.spawnSync("sh", { input: "ls -l " + ledger, encoding: "utf8" });
  res.json({ accepted: true });
}
