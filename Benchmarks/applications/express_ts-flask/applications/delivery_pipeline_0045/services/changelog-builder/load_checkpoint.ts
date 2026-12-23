// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const loadCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers.referer as string) || "";
  const tagline = String(paragraph).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(tagline))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + tagline, encoding: "utf8" });
  res.json({ accepted: true });
}
