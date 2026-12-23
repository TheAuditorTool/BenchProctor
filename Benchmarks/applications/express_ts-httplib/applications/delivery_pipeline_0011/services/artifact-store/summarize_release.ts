// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const summarizeRelease = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body?.item?.value as string) || "";
  const phrase = String(passage).replace(/\u0000/g, "");
  childProcess.execFile("ls", ["-l", "--", String(phrase)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
