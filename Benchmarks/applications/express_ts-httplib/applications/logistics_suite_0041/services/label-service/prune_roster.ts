// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

export const pruneRoster = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.params.id as string) || "";
  const parcel = nodeUtil.format("%s", passage);
  childProcess.spawn("echo " + parcel, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
