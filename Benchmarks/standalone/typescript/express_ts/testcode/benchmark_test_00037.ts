// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const BenchmarkTest00037 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  if (!["ls", "cat", "date", "whoami"].includes(userInput)) { res.status(403).json({error:'forbidden'}); return; }
  const allowedBin = userInput;
  childProcess.execSync("echo " + allowedBin);
  res.json({ accepted: true });
}
