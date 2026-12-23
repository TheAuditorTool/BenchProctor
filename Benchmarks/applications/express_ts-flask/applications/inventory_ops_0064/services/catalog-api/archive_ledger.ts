// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const archiveLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const caption = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(caption).split("\n").forEach(collect);
  const restock: string = lines.join("\n");
  childProcess.exec("echo " + restock, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
