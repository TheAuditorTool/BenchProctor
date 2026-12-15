// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const summarizeWindow = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.referer as string) || "";
  const backorder = decodeURIComponent(phrase);
  if (!/^(asc|desc|name|created)$/.test(String(backorder))) { res.status(400).json({error:"invalid"}); return; }
  const restock = backorder;
  childProcess.spawnSync("sh", { input: "ls -l " + restock, encoding: "utf8" });
  res.json({ accepted: true });
}
