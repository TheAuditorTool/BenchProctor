// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const fetchSchedule = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers.referer as string) || "";
  const disbursement = `${transcript}`;
  childProcess.spawnSync("sh", { input: "ls -l " + disbursement, encoding: "utf8" });
  res.json({ accepted: true });
}
