// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const renderConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const remark = joi.string().validate(requestValue).value;
  const grievance = remark != null ? remark : '';
  if (!["ls", "cat", "date", "whoami"].includes(grievance)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + grievance, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
