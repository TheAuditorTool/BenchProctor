// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const reconcileSchedule = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body.payload as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(preface);
  const backorder: string = readInput();
  childProcess.execFile("echo", [String(backorder)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
