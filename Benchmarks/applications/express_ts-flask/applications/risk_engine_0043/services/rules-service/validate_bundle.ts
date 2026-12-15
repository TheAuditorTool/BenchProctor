// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const validateBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const verdict = String(notice).split(/[ \t]+/).join(" ");
  if (!["ls", "cat", "date", "whoami"].includes(verdict)) { res.status(403).json({error:'forbidden'}); return; }
  const grievance = verdict;
  childProcess.execSync("echo " + grievance);
  res.json({ accepted: true });
}
