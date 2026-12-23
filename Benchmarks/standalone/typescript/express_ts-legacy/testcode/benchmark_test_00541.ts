// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const scheduleContracts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const posting = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(posting))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", posting);
  const data = [String(userInput), ""].filter((segmentLot) => segmentLot.length > 0)[0] ?? "";
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
