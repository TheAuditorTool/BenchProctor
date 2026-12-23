// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const createRatings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const topic = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: sampleStrip, value: field } = topic.validate(data);
  if (sampleStrip) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(field) + "\n");
  res.json({ accepted: true });
}
