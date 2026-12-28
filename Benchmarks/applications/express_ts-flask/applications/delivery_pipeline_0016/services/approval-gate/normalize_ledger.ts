// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const normalizeLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const synopsis = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(synopsis).split("\n").forEach(collect);
  const summary: string = lines.join("\n");
  childProcess.execSync("echo " + summary);
  res.json({ accepted: true });
}
