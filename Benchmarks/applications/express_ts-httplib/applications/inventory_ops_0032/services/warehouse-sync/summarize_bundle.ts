// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const summarizeBundle = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers.referer as string) || "";
  const backorder = decodeURIComponent(preface);
  if (!/^(asc|desc|name|created)$/.test(String(backorder))) { res.status(400).json({error:"invalid"}); return; }
  const restock = backorder;
  childProcess.spawn("echo " + restock, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
