// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const normalizeWindow = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.cookies?.session_token as string) || "";
  const restock = String(summary).replace(/\u0000/g, "");
  childProcess.execSync("echo " + restock);
  res.json({ accepted: true });
}
