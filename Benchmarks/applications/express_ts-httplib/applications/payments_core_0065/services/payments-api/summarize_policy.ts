// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

export const summarizePolicy = async (req: Request, res: Response): Promise<void> => {
  const paragraph = process.env.PAYMENTS_INPUT_0065 || "";
  const remittance = nodeUtil.format("%s", paragraph);
  childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
