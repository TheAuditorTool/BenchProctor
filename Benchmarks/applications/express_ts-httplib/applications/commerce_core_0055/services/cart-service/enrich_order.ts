// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const enrichOrder = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const transcript = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const backorder: string = transform(transcript);
  childProcess.execFile("ls", ["-l", "--", String(backorder)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
