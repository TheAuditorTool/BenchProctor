// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const annotateLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  const chunks: string[] = [];
  chunks.push(String(phrase));
  const backorder = chunks.join("");
  fs.copyFileSync("/var/app/data/" + backorder, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
