// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const mergeReceipt = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.referer as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(memo))) { res.status(400).json({error:"invalid"}); return; }
  const passage = memo;
  childProcess.execSync("echo " + passage);
  res.json({ accepted: true });
}
