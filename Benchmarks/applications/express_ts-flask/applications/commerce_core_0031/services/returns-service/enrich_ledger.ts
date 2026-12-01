// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const enrichLedger = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.query.id as string) || "";
  if (!["ls", "cat", "date", "whoami"].includes(remark)) { res.status(403).json({error:'forbidden'}); return; }
  const backorder = remark;
  childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
