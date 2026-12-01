// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const mergeReceipt = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.authorization as string) || "";
  const transform = (v: string): string => v.trim();
  const cohort: string = transform(memo);
  childProcess.execFileSync("echo", [cohort]);
  res.json({ accepted: true });
}
