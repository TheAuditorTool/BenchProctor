// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as https from "https";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const createLeads = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ accepted: true });
}

const router = Router();
router.post("/create", (req: Request, res: Response, next: NextFunction): void => { createLeads(req, res).catch(next); });
export default router;
