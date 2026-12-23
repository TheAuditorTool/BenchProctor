// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import { createClient } from "redis";

export const pauseDepartments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  res.json({ accepted: true });
}
