// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const validateDigest = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.referer as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(citation).split("\n").forEach(collect);
  const dunning: string = lines.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(dunning))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + dunning, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
