// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const pruneSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const notice = joi.string().validate(requestValue).value;
  const verdict = notice != null ? notice : '';
  fs.unlinkSync("/var/app/data/" + verdict);
  res.json({ accepted: true });
}
