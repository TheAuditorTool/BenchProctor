// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const publishReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const backorder = String(preface).replace(/\u0000/g, "");
  const restock = path.resolve("/var/app/data", backorder);
  if (!restock.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(restock);
  res.json({ accepted: true });
}
