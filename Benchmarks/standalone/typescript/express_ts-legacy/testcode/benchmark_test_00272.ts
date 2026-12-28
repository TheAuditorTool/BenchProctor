// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const archiveVouchers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunk = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9_.%]+$/.test(chunk)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", chunk);
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data: string = lines.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + data, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
