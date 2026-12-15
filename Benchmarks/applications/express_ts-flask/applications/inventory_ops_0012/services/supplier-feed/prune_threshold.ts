// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const pruneThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const backorder: string = transform(phrase);
  if (!/^(asc|desc|name|created)$/.test(String(backorder))) { res.status(400).json({error:"invalid"}); return; }
  const restock = backorder;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + restock);
  res.json({ accepted: true });
}
