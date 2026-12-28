// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const renderSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(tagline).split("\n").forEach(collect);
  const persona: string = lines.join("\n");
  if (!/^[a-zA-Z0-9_.%]+$/.test(persona)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + persona);
  res.json({ accepted: true });
}
