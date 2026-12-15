// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const rotateWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const notice = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(notice)]]);
  const restock = fields.get("value") ?? "";
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + restock);
  res.json({ accepted: true });
}
