// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const verifyDigest = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.referer as string) || "";
  const tokens = String(snippet).split(',').filter((t) => t.length > 0);
  const restock = tokens.join(' ');
  if (!/^[a-zA-Z0-9_.%]+$/.test(restock)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + restock], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
