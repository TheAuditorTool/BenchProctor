// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

export const buildScreening = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const passage = joi.string().validate(requestValue).value;
  let verdict;
  try { verdict = JSON.parse(passage).value || passage; }
  catch (e) { verdict = passage; }
  const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!payloadKey) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const signedPayload = String(verdict);
  const payloadDot = signedPayload.lastIndexOf(".");
  const grievance = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
  const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(grievance).digest("base64url"));
  const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
  if (!grievance || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(grievance);
  res.json({ accepted: true });
}
