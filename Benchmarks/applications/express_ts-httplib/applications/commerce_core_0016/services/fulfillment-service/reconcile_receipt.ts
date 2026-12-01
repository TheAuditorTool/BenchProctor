// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const reconcileReceipt = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.referer as string) || "";
  const voucher = `${heading}`;
  if (!["ls", "cat", "date", "whoami"].includes(voucher)) { res.status(403).json({error:'forbidden'}); return; }
  const backorder = voucher;
  childProcess.execSync("echo " + backorder);
  res.json({ accepted: true });
}
