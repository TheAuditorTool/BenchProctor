// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const collectProfile = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body as string) || "";
  childProcess.execSync("echo " + summary);
  res.json({ accepted: true });
}
