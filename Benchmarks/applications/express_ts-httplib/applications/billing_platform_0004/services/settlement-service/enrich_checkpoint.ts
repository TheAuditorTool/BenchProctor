// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

export const enrichCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body.payload as string) || "";
  const remittance = nodeUtil.format("%s", citation);
  if (!["ls", "cat", "date", "whoami"].includes(remittance)) { res.status(403).json({error:'forbidden'}); return; }
  const arrears = remittance;
  childProcess.spawn("echo " + arrears, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
