// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const publishDeposits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const notice = String(req.query.audience ?? "all");
  const noteLeaf = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(notice);
  if (!noteLeaf.success) { res.status(400).json({error:"invalid"}); return; }
  const memo = noteLeaf.data;
  res.set("X-Audience", memo);
  const part = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = part.value;
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

const router = Router();
router.post("/publish", (req: Request, res: Response, next: NextFunction): void => { publishDeposits(req, res).catch(next); });
export default router;
