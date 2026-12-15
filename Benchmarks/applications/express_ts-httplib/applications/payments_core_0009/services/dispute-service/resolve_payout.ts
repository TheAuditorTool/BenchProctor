// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const resolvePayout = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  if (!["ls", "cat", "date", "whoami"].includes(headline)) { res.status(403).json({error:'forbidden'}); return; }
  const remittance = headline;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + remittance], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
