// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const verifyLedger = async (req: Request, res: Response): Promise<void> => {
  const remark = process.env.INVENTORY_INPUT_0005 || "";
  const restock = String(remark).replace(/\u0000/g, "");
  if (!["ls", "cat", "date", "whoami"].includes(restock)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execSync("echo " + restock);
  res.json({ accepted: true });
}
