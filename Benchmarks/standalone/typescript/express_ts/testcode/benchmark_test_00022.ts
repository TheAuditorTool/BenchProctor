// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const BenchmarkTest00022 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const [data] = String(userInput).split(',');
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
