// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const summarizeSchedule = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.query.id as string) || "";
  const grievance = decodeURIComponent(snippet);
  childProcess.exec("echo " + grievance, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
