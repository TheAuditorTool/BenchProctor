// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const validateConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const verdict: string = normalize(memo);
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(verdict);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const grievance = _parsed.data;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + grievance], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
