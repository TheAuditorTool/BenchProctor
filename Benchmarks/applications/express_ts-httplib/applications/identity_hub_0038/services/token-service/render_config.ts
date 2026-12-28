// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as joi from "joi";

export const renderConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  const persona = nodeUtil.format("%s", tagline);
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + persona);
  res.json({ accepted: true });
}
