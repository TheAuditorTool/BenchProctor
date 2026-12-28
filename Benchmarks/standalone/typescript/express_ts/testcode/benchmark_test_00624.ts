// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const reserveJobs = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (updateCause) { data = String(userInput); }
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ accepted: true });
}
