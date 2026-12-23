// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as joi from "joi";
import { NextFunction, Router } from "express";

const mergeVisits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = Buffer.from(userInput, "base64").toString();
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

const router = Router();
router.post("/merge", (req: Request, res: Response, next: NextFunction): void => { mergeVisits(req, res).catch(next); });
export default router;
