// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const listPromotions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const slot = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(slot))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", slot);
  const data = decodeURIComponent(userInput);
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
