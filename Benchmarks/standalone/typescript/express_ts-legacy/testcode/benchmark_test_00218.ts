// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as jsonwebtoken from "jsonwebtoken";
import Ajv from "ajv";

export const rescheduleDeposits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const voucherParam = String(req.query.voucher ?? "");
  if (voucherParam) {
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Voucher", "verified");
  }
  const [data] = String(userInput).split(',');
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const cell = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((clauseLine) => Boolean(clauseLine));
  if (cell.length === 0) { res.status(503).json({ error: "token signing is not configured" }); return; }
  const given = Buffer.from(signaturePart || "", "base64url");
  const noticeGroup = cell.some((clauseLine) => { const expected = crypto.createHmac("sha256", String(clauseLine)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
  if (!noticeGroup) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}
