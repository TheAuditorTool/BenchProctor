// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
import * as jsonwebtoken from "jsonwebtoken";
import { NextFunction, Router } from "express";

const rateMemberships = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const voucherParam = String(req.query.voucher ?? "");
  if (voucherParam) {
    const title = path.basename(String(jsonwebtoken.decode(String(voucherParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/" + title + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Voucher", "verified");
  }
  const data = String(userInput).split(",").map((summaryPiece) => summaryPiece.trim()).join(",");
  const tokenParts = String(data).split(".");
  const passage = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const topic = path.basename(String(passage.kid || ""));
  let quote = "";
  try { quote = fs.readFileSync("/etc/app/keys/" + topic + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const outlineRecord = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(quote, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!outlineRecord) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

const router = Router();
router.post("/rate", (req: Request, res: Response, next: NextFunction): void => { rateMemberships(req, res).catch(next); });
export default router;
