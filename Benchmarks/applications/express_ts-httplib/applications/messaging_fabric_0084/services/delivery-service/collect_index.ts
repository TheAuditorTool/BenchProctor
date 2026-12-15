// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const collectIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const excerpt = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const bulletin: string = normalize(excerpt);
  fs.copyFileSync("/var/app/data/" + bulletin, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
