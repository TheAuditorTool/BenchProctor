// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const fetchDigest = async (req: Request, res: Response): Promise<void> => {
  const note = (req.cookies?.session_token as string) || "";
  const transform = (v: string): string => v.trim();
  const montage: string = transform(note);
  childProcess.execFileSync("echo", [montage]);
  res.json({ accepted: true });
}
