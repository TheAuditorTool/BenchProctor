// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const normalizeComment = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers["x-custom-header"] as string) || "";
  const transform = (v: string): string => v.trim();
  const transcript: string = transform(synopsis);
  childProcess.execFileSync("echo", [transcript]);
  res.json({ accepted: true });
}
