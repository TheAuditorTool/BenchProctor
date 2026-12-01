// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const enrichSchedule = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["user-agent"] as string) || "";
  childProcess.execFile("echo", [String(subtitle)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
