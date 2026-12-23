// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const validateThreshold = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.cookies?.session_token as string) || "";
  const gauge = String(heading).replace(/\u0000/g, "");
  childProcess.execSync("echo " + gauge);
  res.json({ accepted: true });
}
