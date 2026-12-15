// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const mergeSchedule = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.cookies?.session_token as string) || "";
  const voucher = Buffer.from(snippet, "hex").toString();
  if (!/^[a-zA-Z0-9_.%]+$/.test(voucher)) { res.status(400).json({error:"invalid"}); return; }
  const backorder = voucher;
  childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
