// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const renderThreshold = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body?.payload as string) || "";
  childProcess.exec("echo " + transcript, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
