// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const collectLedger = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["user-agent"] as string) || "";
  const handshake = String(subtitle).replace(/\u0000/g, "");
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(handshake);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const memo = _parsed.data;
  childProcess.execSync("echo " + memo);
  res.json({ accepted: true });
}
