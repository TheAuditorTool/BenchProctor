// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

export const pruneRoster = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.cookies?.session_token as string) || "";
  const parcel = nodeUtil.format("%s", passage);
  childProcess.execSync("echo " + parcel);
  res.json({ accepted: true });
}
