// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const rescheduleCarriers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const ownedRecords: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const position = String(data).trim();
  if (!/^[0-9]+$/.test(position) || Number(position) >= ownedRecords.length) { res.status(403).json({error:"forbidden"}); return; }
  const processed = String(ownedRecords[Number(position)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(processed)])).rows[0];
  res.json({ document: doc || null }); return;
}

const router = Router();
router.post("/reschedule", (req: Request, res: Response, next: NextFunction): void => { rescheduleCarriers(req, res).catch(next); });
export default router;
