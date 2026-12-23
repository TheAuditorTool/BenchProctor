// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const estimateLeads = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.item?.value as string) || "";
  const summaryBatch = String(req.query.zone ?? "UTC");
  const sentence = childProcess.execFileSync("echo", [summaryBatch]).toString().trim();
  res.set("X-Zone", sentence);
  const fragment: string[] = [];
  for (const field of String(userInput).split(',')) { if (field !== '') { fragment.push(field); } }
  const data: string = fragment.join(',');
  childProcess.execFile("echo", [String(data)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
