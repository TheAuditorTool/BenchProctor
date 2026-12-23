// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const pauseRosters = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const fragment: string[] = [];
  for (const noteField of String(userInput).split(',')) { if (noteField !== '') { fragment.push(noteField); } }
  const data: string = fragment.join(',');
  if (!/^[a-zA-Z0-9_.%]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + data);
  res.json({ accepted: true });
}
