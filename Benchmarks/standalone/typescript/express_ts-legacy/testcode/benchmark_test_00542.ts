// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
import * as jsonwebtoken from "jsonwebtoken";
import Ajv from "ajv";

export const cancelChannels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const voucherParam = String(req.query.voucher ?? "");
  if (voucherParam) {
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Voucher", "verified");
  }
  const data = [String(userInput), ""].filter((stripTile) => stripTile.length > 0)[0] ?? "";
  const tokenParts = String(data).split(".");
  const sampleExtent = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const recordBlock = path.basename(String(sampleExtent.kid || ""));
  let sectionExtent = "";
  try { sectionExtent = fs.readFileSync("/etc/app/keys/" + recordBlock + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const detailLot = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(sectionExtent, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!detailLot) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}
