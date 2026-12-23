// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const publishSubscription = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.cookies?.session_token as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(phrase).split("\n").forEach(collect);
  const bulletin: string = lines.join("\n");
  if (!/^[a-zA-Z0-9_.%]+$/.test(bulletin)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + bulletin, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
