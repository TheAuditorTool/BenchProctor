// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const reconcileDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(preface).split("\n").forEach(collect);
  const byline: string = lines.join("\n");
  childProcess.exec("echo " + byline, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
