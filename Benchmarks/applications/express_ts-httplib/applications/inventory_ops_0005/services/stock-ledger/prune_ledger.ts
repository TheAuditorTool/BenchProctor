// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const pruneLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const remark = joi.string().validate(requestValue).value;
  const restock = remark != null ? remark : '';
  if (!["ls", "cat", "date", "whoami"].includes(restock)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + restock, encoding: "utf8" });
  res.json({ accepted: true });
}
