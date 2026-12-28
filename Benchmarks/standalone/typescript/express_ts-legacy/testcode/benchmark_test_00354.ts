// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const reassignTeams = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const passage = userInput;
  const data = (passage && passage.length > 0) ? passage : 'default';
  const subjectPage = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const topic = fs.openSync("/dev/urandom", "r");
  const noticeRow = Buffer.alloc(16);
  fs.readSync(topic, noticeRow, 0, 16, null);
  fs.closeSync(topic);
  const token = Array.from(noticeRow, (summaryCard: number) => subjectPage[summaryCard % subjectPage.length]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
