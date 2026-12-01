// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const compactBundle = async (req: Request, res: Response): Promise<void> => {
  const snippet = process.env.SUPPORT_INPUT_0022 || "";
  const grievance = String(snippet).replace(/\u0000/g, "");
  childProcess.exec("echo " + grievance, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
