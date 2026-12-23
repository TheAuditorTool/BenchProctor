// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const pruneConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const parts: string[] = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const montage: string = parts.join(',');
  if (!/^[a-zA-Z0-9_.%]+$/.test(montage)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + montage, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
