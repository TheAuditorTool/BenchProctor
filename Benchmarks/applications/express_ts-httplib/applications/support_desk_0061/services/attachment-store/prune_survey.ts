// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const pruneSurvey = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  const inquiry = `${preface}`;
  if (!["ls", "cat", "date", "whoami"].includes(inquiry)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execSync("echo " + inquiry);
  res.json({ accepted: true });
}
