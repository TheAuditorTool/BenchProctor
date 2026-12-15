// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const reserveBenefits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}
