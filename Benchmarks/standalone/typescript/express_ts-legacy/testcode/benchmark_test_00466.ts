// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";

export const summarizeLeases = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((caption) => caption.length > 0)[0] ?? "";
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const quoteTile = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((topic) => Boolean(topic));
  if (quoteTile.length === 0) { res.status(503).json({ error: "token signing is not configured" }); return; }
  const given = Buffer.from(signaturePart || "", "base64url");
  const sentence = quoteTile.some((topic) => { const expected = crypto.createHmac("sha256", String(topic)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
  if (!sentence) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}
