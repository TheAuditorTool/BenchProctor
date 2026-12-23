// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const summarizeCanary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const passage = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(passage).split("\n").forEach(collect);
  const heading: string = lines.join("\n");
  if (!["ls", "cat", "date", "whoami"].includes(heading)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + heading, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
