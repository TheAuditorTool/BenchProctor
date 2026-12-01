// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const BenchmarkTest00132 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  if (!["ls", "cat", "date", "whoami"].includes(userInput)) { res.status(403).json({error:'forbidden'}); return; }
  const allowedBin = userInput;
  childProcess.exec("echo " + allowedBin, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
