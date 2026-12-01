// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const BenchmarkTest00258 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.payload as string) || "";
  childProcess.spawn("echo " + userInput, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
