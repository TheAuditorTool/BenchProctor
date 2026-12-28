// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const compactMessage = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(headline).split("\n").forEach(collect);
  const bulletin: string = lines.join("\n");
  if (!/^[a-zA-Z0-9_.%]+$/.test(bulletin)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + bulletin, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
