// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const resolveRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
  const inquiry: string = parts.join(',');
  fs.unlinkSync("/var/app/data/" + inquiry);
  res.json({ accepted: true });
}
