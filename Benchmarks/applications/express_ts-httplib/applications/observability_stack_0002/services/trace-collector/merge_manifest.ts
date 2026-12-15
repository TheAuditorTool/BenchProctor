// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const mergeManifest = async (req: Request, res: Response): Promise<void> => {
  const headline = process.env.TELEMETRY_INPUT_0002 || "";
  childProcess.exec("echo " + headline, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
