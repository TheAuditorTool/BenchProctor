// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const verifyRecord = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.body?.item?.value as string) || "";
  childProcess.execFile("ls", ["-l", "--", String(subject)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
