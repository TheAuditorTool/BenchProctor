// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

export const compactProfile = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body.field as string) || "";
  const remittance = nodeUtil.format("%s", subtitle);
  childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
