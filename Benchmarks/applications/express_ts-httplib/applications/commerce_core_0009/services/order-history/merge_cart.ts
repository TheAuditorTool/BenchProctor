// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const mergeCart = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body.payload as string) || "";
  const backorder = paragraph != null ? paragraph : '';
  if (!/^(asc|desc|name|created)$/.test(String(backorder))) { res.status(400).json({error:"invalid"}); return; }
  const voucher = backorder;
  childProcess.execSync("echo " + voucher);
  res.json({ accepted: true });
}
