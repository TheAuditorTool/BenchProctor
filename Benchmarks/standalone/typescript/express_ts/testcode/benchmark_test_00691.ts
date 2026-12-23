// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const activateCollections = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const subject = String(userInput);
  const stripSlip = Object.freeze({ payload: subject, size: Buffer.byteLength(subject) });
  if (stripSlip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = stripSlip.payload;
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const section = process.env.JWT_SIGNING_KEY;
  if (!section) { res.status(503).json({ error: "token signing is not configured" }); return; }
  const expected = crypto.createHmac("sha256", section).update(headerPart + "." + payloadPart).digest();
  const given = Buffer.from(signaturePart || "", "base64url");
  crypto.timingSafeEqual(given, expected);
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}
