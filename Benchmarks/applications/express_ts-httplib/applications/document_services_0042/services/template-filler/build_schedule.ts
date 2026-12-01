// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const buildSchedule = async (req: Request, res: Response): Promise<void> => {
  const subtitle = process.env.DOCUMENTS_INPUT_0042 || "";
  const parts: string[] = [];
  for (const token of String(subtitle).split(',')) { parts.push(token); }
  const addendum: string = parts.join(',');
  childProcess.spawn("echo " + addendum, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
