// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const validateCaption = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.cookies?.session_token as string) || "";
  const montage = remark != null ? remark : '';
  childProcess.execFile("echo", [String(montage)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
