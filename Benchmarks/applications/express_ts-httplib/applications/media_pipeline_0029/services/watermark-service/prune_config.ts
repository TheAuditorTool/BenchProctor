// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const pruneConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const montage = String(phrase).replace(/\u0000/g, "");
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(montage);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const rendition = _parsed.data;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + rendition], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
