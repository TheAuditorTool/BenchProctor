// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as joi from "joi";
import { Router } from "express";

const archiveContacts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(processed) + "\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/archive", archiveContacts);
export default router;
