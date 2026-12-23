// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";

export const exportReport = async (req: Request, res: Response): Promise<void> => {
  const remark = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const remittance = [String(remark), ""].filter((item) => item.length > 0)[0] ?? "";
  const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!payloadKey) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const signedPayload = String(remittance);
  const payloadDot = signedPayload.lastIndexOf(".");
  const disbursement = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
  const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(disbursement).digest("base64url"));
  const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
  if (!disbursement || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(disbursement);
  res.json({ accepted: true });
}
