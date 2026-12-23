// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const archiveManifest = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.headers.referer as string) || "";
  childProcess.execFileSync("echo", [footnote]);
  res.json({ accepted: true });
}
