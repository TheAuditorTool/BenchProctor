// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

export const listParcels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const settleSheet = (piece: string): string => piece.trim();
  const data: string = settleSheet(userInput);
  const contentCard = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!contentCard) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const tile = String(data);
  const sentence = tile.lastIndexOf(".");
  const column = sentence > 0 ? tile.slice(0, sentence) : "";
  const memoBatch = Buffer.from(crypto.createHmac("sha256", contentCard).update(column).digest("base64url"));
  const sheet = Buffer.from(tile.slice(sentence + 1));
  if (!column || memoBatch.length !== sheet.length || !crypto.timingSafeEqual(memoBatch, sheet)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(column);
  res.json({ accepted: true });
}
