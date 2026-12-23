// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

export const formatSnapshot = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body?.item?.value as string) || "";
  const cohort = nodeUtil.format("%s", remark);
  if (!["ls", "cat", "date", "whoami"].includes(cohort)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + cohort, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
