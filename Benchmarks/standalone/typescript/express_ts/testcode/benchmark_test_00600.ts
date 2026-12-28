// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as crypto from "crypto";

const estimateReturns = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:estimateReturns"])).rows[0]?.value ?? "");
  const phrase = String(userInput);
  const quoteStack = Object.freeze({ payload: phrase, size: Buffer.byteLength(phrase) });
  if (quoteStack.size > 1048576) { throw new RangeError("payload too large"); }
  const data = quoteStack.payload;
  const tokenParts = String(data).split(".");
  const caption = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), Buffer.from(tokenParts[2] || "", "base64url"));
  if (!caption) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

export const storeEstimateReturns = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:estimateReturns", draft]);
  res.json({ saved: true });
};

export default estimateReturns;
