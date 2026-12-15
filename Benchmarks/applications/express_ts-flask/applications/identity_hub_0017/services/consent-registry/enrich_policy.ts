// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const enrichPolicy = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.cookies?.session_token as string) || "";
  const parts: string[] = [];
  for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
  const persona: string = parts.join(',');
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(persona);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const subject = _parsed.data;
  childProcess.exec("echo " + subject, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
