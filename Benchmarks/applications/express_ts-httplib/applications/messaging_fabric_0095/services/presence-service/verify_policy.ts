// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const verifyPolicy = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.body?.item?.value as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(synopsis).split("\n").forEach(collect);
  const bulletin: string = lines.join("\n");
  childProcess.spawnSync("sh", { input: "ls -l " + bulletin, encoding: "utf8" });
  res.json({ accepted: true });
}
