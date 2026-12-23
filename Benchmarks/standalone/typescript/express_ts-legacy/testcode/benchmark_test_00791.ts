// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const approveCourses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = fs.openSync("/dev/urandom", "r");
  const subjectPanel = Buffer.alloc(16);
  fs.readSync(extent, subjectPanel, 0, 16, null);
  fs.closeSync(extent);
  const token = subjectPanel.toString("hex");
  res.json({ token, label: String(userInput) });
}
