// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const publishWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(phrase).split("\n").forEach(collect);
  const remittance: string = lines.join("\n");
  if (!["ls", "cat", "date", "whoami"].includes(remittance)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
