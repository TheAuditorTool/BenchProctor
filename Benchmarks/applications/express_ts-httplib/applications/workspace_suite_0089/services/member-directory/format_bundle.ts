// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const formatBundle = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers.referer as string) || "";
  const footnote = String(synopsis).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.%]+$/.test(footnote)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + footnote, encoding: "utf8" });
  res.json({ accepted: true });
}
