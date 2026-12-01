// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const resolveHeader = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body as string) || "";
  const tokens = String(paragraph).split(',').filter((t) => t.length > 0);
  const backorder = tokens.join(' ');
  childProcess.execFile("echo", [String(backorder)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
