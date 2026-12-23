// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const resolveIndex = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.referer as string) || "";
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(phrase);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const ledger = _parsed.data;
  childProcess.spawn("echo " + ledger, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
