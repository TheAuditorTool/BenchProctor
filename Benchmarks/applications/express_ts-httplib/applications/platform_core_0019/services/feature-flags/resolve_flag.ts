// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

export const resolveFlag = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body?.field as string) || "";
  const persona = nodeUtil.format("%s", passage);
  childProcess.execSync("echo " + persona);
  res.json({ accepted: true });
}
