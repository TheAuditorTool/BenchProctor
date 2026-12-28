// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const enrichComment = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.referer as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(phrase))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + phrase, encoding: "utf8" });
  res.json({ accepted: true });
}
