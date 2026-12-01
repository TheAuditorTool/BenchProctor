// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const resolveReceipt = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body as string) || "";
  const voucher = remark != null ? remark : '';
  if (!["ls", "cat", "date", "whoami"].includes(voucher)) { res.status(403).json({error:'forbidden'}); return; }
  const backorder = voucher;
  childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
