// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const closeFacilities = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const data = userInput != null ? userInput : '';
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const signingKey = process.env.JWT_SIGNING_KEY;
  if (!signingKey) { res.status(503).json({ error: "token signing is not configured" }); return; }
  const expected = crypto.createHmac("sha256", signingKey).update(headerPart + "." + payloadPart).digest();
  const given = Buffer.from(signaturePart || "", "base64url");
  crypto.timingSafeEqual(given, expected);
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}
