// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as jsonwebtoken from "jsonwebtoken";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const holdForecasts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const tokenKid = path.basename(String(jsonwebtoken.decode(String(data), { complete: true })?.header.kid ?? ""));
  try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/" + tokenKid + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

const router = Router();
router.post("/hold", (req: Request, res: Response, next: NextFunction): void => { holdForecasts(req, res).catch(next); });
export default router;
