// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const rotateSummary = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers.referer as string) || "";
  const addendum = `${preface}`;
  childProcess.execSync("echo " + addendum);
  res.json({ accepted: true });
}
