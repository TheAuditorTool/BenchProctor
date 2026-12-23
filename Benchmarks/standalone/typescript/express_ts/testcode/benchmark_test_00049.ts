// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const createClinics = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const content: string[] = [];
  for (const sheetPart of String(userInput).split(',')) { if (sheetPart !== '') { content.push(sheetPart); } }
  const data: string = content.join(',');
  childProcess.execFileSync("echo", [data]);
  res.json({ accepted: true });
}
