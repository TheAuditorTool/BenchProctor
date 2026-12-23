// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as joi from "joi";
import { Router } from "express";

const archiveExpenses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const item = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: sampleLot, value: text } = item.validate(data);
  if (sampleLot) { res.status(400).json({error:"invalid"}); return; }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + text + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

const router = Router();
router.post("/archive", archiveExpenses);
export default router;
