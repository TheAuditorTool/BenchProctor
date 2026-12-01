// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const BenchmarkTest00074 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  childProcess.exec("echo " + userInput, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
