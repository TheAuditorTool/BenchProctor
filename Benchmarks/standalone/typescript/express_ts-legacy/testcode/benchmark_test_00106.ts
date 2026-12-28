// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const closePositions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + userInput);
  res.json({ accepted: true });
}
