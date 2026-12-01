// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const renderEscalation = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body as string) || "";
  const grievance = summary != null ? summary : '';
  if (!/^(asc|desc|name|created)$/.test(String(grievance))) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  childProcess.exec("echo " + inquiry, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
