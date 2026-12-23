// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const exportBundle = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body?.item?.value as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(remark).split("\n").forEach(collect);
  const bulletin: string = lines.join("\n");
  if (!["ls", "cat", "date", "whoami"].includes(bulletin)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + bulletin, encoding: "utf8" });
  res.json({ accepted: true });
}
