// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const verifyHeader = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers["user-agent"] as string) || "";
  const tokens = String(preface).split(',').filter((t) => t.length > 0);
  const backorder = tokens.join(' ');
  childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
