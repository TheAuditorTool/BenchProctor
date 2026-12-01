// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const exportSchedule = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.query.id as string) || "";
  const verdict = headline != null ? headline : '';
  childProcess.execSync("echo " + verdict);
  res.json({ accepted: true });
}
