// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
import * as jsonwebtoken from "jsonwebtoken";

export const closeTransfers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const receiptParam = String(req.query.receipt ?? "");
  if (receiptParam) {
    const sample = path.basename(String(jsonwebtoken.decode(String(receiptParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/" + sample + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Receipt", "verified");
  }
  const elementEntry = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = elementEntry;
  const tokenParts = String(data).split(".");
  const fragment = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const phrase = path.basename(String(fragment.kid || ""));
  let contentPage = "";
  try { contentPage = fs.readFileSync("/etc/app/keys/" + phrase + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const fragmentLeaf = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(contentPage, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!fragmentLeaf) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}
