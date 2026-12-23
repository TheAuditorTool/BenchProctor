// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const renderReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(headline).split("\n").forEach(collect);
  const inquiry: string = lines.join("\n");
  childProcess.execFile("echo", [String(inquiry)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
