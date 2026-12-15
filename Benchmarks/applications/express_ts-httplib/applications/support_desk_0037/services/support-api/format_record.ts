// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const formatRecord = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body.item?.value as string) || "";
  const inquiry = String(tagline).replace(/\u0000/g, "");
  childProcess.execFile("ls", ["-l", "--", String(inquiry)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
