// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

export const rotateReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const wording = joi.string().validate(requestValue).value;
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(wording);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const footnote = _parsed.data;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + footnote], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
