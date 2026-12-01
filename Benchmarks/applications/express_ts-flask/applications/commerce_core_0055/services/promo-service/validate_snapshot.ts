// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const validateSnapshot = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.query.id as string) || "";
  const transform = (v: string): string => v.trim();
  const backorder: string = transform(transcript);
  childProcess.execFileSync("echo", [backorder]);
  res.json({ accepted: true });
}
