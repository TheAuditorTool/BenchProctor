// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

export const summarizeRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const synopsis = _boundInput.success ? _boundInput.data : requestValue;
  const text: string = String(synopsis);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const handshake: string = collected.join('');
  const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!payloadKey) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const signedPayload = String(handshake);
  const payloadDot = signedPayload.lastIndexOf(".");
  const note = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
  const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(note).digest("base64url"));
  const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
  if (!note || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(note);
  res.json({ accepted: true });
}
