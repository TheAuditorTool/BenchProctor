// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

const submitSurveys = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const parts: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data: string = parts.join(',');
  childProcess.execFile("ls", ["-l", "--", String(data)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

export default submitSurveys;
