// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as jsonwebtoken from "jsonwebtoken";
import * as joi from "joi";
import { Router } from "express";

const suspendPortfolios = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const receiptParam = String(req.query.receipt ?? "");
  if (receiptParam) {
    try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Receipt", "verified");
  }
  const excerpt: string[] = [];
  for (const subjectField of String(userInput).split(',')) { if (subjectField !== '') { excerpt.push(subjectField); } }
  const data: string = excerpt.join(',');
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const portion = process.env.JWT_SIGNING_KEY;
  if (!portion) { res.status(503).json({ error: "token signing is not configured" }); return; }
  const expected = crypto.createHmac("sha256", portion).update(headerPart + "." + payloadPart).digest();
  const given = Buffer.from(signaturePart || "", "base64url");
  crypto.timingSafeEqual(given, expected);
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

const router = Router();
router.post("/suspend", suspendPortfolios);
export default router;
