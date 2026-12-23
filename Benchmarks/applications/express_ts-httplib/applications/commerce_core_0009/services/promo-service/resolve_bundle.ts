// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const resolveBundle = async (req: Request, res: Response): Promise<void> => {
  const paragraph = process.env.ORDERS_INPUT_0009 || "";
  const backorder = `${paragraph}`;
  if (!["ls", "cat", "date", "whoami"].includes(backorder)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + backorder], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
