// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

export const resolveReceipt = async (req: Request, res: Response): Promise<void> => {
  const memo = process.env.TELEMETRY_INPUT_0060 || "";
  const cohort = nodeUtil.format("%s", memo);
  childProcess.spawn("echo " + cohort, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
