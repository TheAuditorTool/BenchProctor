// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const verifyCanary = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers["x-custom-header"] as string) || "";
  childProcess.execFile("echo", [String(note)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
