// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const publishThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const summary = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const addendum: string = transform(summary);
  childProcess.execFile("ls", ["-l", "--", String(addendum)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
