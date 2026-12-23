// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const suspendShifts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const notice = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(notice))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", notice);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ accepted: true });
}
