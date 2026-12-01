// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const reconcileHeader = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.referer as string) || "";
  childProcess.exec("echo " + citation, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
