// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const annotateReceipt = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.cookies?.session_token as string) || "";
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(passage);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const footnote = _parsed.data;
  childProcess.spawn("echo " + footnote, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
