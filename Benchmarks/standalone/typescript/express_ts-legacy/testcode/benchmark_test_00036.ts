// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const activateCarts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ accepted: true });
}
