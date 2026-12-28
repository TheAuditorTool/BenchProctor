// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const exportDigest = async (req: Request, res: Response): Promise<void> => {
  const heading = process.env.INTEGRATIONS_INPUT_0037 || "";
  childProcess.exec("echo " + heading, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
