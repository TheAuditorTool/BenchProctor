// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const rescheduleBadges = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const data = `${userInput}`;
  const excerpt = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: summaryPage, value: element } = excerpt.validate(data);
  if (summaryPage) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", element + ",ok\n");
  res.json({ status: "ok" });
}
