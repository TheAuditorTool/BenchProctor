// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const notifyRegistrations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const strip = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(strip))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", strip);
  const paragraphBatch = String(userInput).split(',').filter((card) => card.length > 0);
  const data = paragraphBatch.join(' ');
  childProcess.execSync("echo " + data);
  res.json({ accepted: true });
}
