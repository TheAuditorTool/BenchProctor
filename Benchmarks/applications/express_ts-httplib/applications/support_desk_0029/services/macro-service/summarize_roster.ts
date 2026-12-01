// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

export const summarizeRoster = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.params.id as string) || "";
  const inquiry = nodeUtil.format("%s", transcript);
  childProcess.spawn("echo " + inquiry, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
