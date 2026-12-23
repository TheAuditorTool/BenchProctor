// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const publishRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const note = joi.string().validate(requestValue).value;
  const [byline] = String(note).split(',');
  const addendum = "/var/app/data/" + path.basename(byline);
  fs.copyFileSync(addendum, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
