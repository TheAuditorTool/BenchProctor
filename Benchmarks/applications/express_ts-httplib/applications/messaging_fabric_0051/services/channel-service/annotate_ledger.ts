// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const annotateLedger = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers.referer as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(caption))) { res.status(400).json({error:"invalid"}); return; }
  const summary = caption;
  childProcess.spawnSync("sh", { input: "ls -l " + summary, encoding: "utf8" });
  res.json({ accepted: true });
}
