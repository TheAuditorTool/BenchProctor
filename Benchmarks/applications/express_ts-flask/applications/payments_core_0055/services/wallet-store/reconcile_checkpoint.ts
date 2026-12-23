// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const reconcileCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const remark = process.env.PAYMENTS_INPUT_0055 || "";
  const [remittance] = String(remark).split(',');
  childProcess.execFileSync("echo", [remittance]);
  res.json({ accepted: true });
}
