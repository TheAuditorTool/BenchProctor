// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const compactWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const summary = joi.string().validate(requestValue).value;
  const grievance = decodeURIComponent(summary);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + grievance);
  res.json({ accepted: true });
}
