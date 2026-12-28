// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";

export const rotateThreshold = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.cookies?.session_token as string) || "";
  const transform = (v: string): string => v.trim();
  const ledger: string = transform(wording);
  const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!payloadKey) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const signedPayload = String(ledger);
  const payloadDot = signedPayload.lastIndexOf(".");
  const disbursement = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
  const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(disbursement).digest("base64url"));
  const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
  if (!disbursement || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(disbursement);
  res.json({ accepted: true });
}
