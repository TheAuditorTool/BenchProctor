// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const reconcilePolicy = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body.item?.value as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(passage).split("\n").forEach(collect);
  const heading: string = lines.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(heading))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + heading, encoding: "utf8" });
  res.json({ accepted: true });
}
