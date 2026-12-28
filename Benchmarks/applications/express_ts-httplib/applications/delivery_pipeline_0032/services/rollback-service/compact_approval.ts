// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const compactApproval = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const note = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(note).split("\n").forEach(collect);
  const summary: string = lines.join("\n");
  if (!/^[a-zA-Z0-9_.%]+$/.test(summary)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + summary], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
