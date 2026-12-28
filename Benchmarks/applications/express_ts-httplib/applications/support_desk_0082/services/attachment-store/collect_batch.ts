// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const collectBatch = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers.referer as string) || "";
  const grievance = `${summary}`;
  if (!/^(asc|desc|name|created)$/.test(String(grievance))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + grievance, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
