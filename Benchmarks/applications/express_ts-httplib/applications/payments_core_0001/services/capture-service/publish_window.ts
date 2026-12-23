// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const publishWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  const remittance = String(phrase).split(",").map((part) => part.trim()).join(",");
  const ledger = path.resolve("/var/app/data", remittance);
  if (!ledger.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", ledger);
  res.json({ accepted: true });
}
