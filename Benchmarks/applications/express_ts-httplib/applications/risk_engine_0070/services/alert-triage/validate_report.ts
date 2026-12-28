// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

export const validateReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const footnote = _boundInput.success ? _boundInput.data : requestValue;
  const verdict = nodeUtil.format("%s", footnote);
  if (!["ls", "cat", "date", "whoami"].includes(verdict)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execSync("echo " + verdict);
  res.json({ accepted: true });
}
