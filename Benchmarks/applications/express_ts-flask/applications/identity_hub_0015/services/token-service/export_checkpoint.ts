// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";

export const exportCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const citation = process.env.IDENTITY_INPUT_0015 || "";
  const persona = [String(citation), ""].filter((item) => item.length > 0)[0] ?? "";
  const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!payloadKey) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const signedPayload = String(persona);
  const payloadDot = signedPayload.lastIndexOf(".");
  const preface = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
  const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(preface).digest("base64url"));
  const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
  if (!preface || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(preface);
  res.json({ accepted: true });
}
