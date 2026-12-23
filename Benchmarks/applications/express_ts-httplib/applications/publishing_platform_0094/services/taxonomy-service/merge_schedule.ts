// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const mergeSchedule = async (req: Request, res: Response): Promise<void> => {
  const excerpt = process.env.PUBLISHING_INPUT_0094 || "";
  const parts: string[] = [];
  for (const token of String(excerpt).split(',')) { if (token !== '') { parts.push(token); } }
  const addendum: string = parts.join(',');
  if (!/^[a-zA-Z0-9_.%]+$/.test(addendum)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + addendum, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
