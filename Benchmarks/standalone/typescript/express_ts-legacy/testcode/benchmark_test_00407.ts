// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
import * as jsonwebtoken from "jsonwebtoken";
import Ajv from "ajv";

const listLocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const receiptParam = String(req.query.receipt ?? "");
  if (receiptParam) {
    try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Receipt", "verified");
  }
  const passage = userInput;
  const data = (passage && passage.length > 0) ? passage : 'default';
  const tokenParts = String(data).split(".");
  const stripColumn = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const title = path.basename(String(stripColumn.kid || ""));
  let caption = "";
  try { caption = fs.readFileSync("/etc/app/keys/" + title + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const quote = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(caption, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!quote) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

export default listLocations;
