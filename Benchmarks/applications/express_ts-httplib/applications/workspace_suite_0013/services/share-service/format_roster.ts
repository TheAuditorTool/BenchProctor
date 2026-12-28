// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const formatRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(notice).split("\n").forEach(collect);
  const memo: string = lines.join("\n");
  if (!["ls", "cat", "date", "whoami"].includes(memo)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execSync("echo " + memo);
  res.json({ accepted: true });
}
