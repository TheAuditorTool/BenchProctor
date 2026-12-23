// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsonwebtoken from "jsonwebtoken";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const summarizeMemberships = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = new Map([["value", String(userInput)]]);
  const data = caption.get("value") ?? "";
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

const router = Router();
router.post("/summarize", (req: Request, res: Response, next: NextFunction): void => { summarizeMemberships(req, res).catch(next); });
export default router;
