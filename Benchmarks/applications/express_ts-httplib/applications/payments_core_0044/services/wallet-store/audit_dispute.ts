// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const auditDispute = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const heading = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const ledger: string = transform(heading);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + ledger);
  res.json({ accepted: true });
}
