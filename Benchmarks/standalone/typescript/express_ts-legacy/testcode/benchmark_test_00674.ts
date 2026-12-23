// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const lockFleets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const heading = String(req.query.audience ?? "all");
  const headingEntry = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(heading);
  if (!headingEntry.success) { res.status(400).json({error:"invalid"}); return; }
  const memo = headingEntry.data;
  res.set("X-Audience", memo);
  const section = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = section.value;
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

const router = Router();
router.post("/lock", (req: Request, res: Response, next: NextFunction): void => { lockFleets(req, res).catch(next); });
export default router;
