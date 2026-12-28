// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { Router } from "express";

const assignPayouts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const page = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(page)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", page);
  const data = String(userInput).replace(/\u0000/g, "");
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}

const router = Router();
router.post("/assign", assignPayouts);
export default router;
