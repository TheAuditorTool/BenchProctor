// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

export const updateCoupons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((record) => record.length > 0)[0] ?? "";
  const postingLine = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!postingLine) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const contentPiece = String(data);
  const noticeRow = contentPiece.lastIndexOf(".");
  const fieldPanel = noticeRow > 0 ? contentPiece.slice(0, noticeRow) : "";
  const stripField = Buffer.from(crypto.createHmac("sha256", postingLine).update(fieldPanel).digest("base64url"));
  const panelLot = Buffer.from(contentPiece.slice(noticeRow + 1));
  if (!fieldPanel || stripField.length !== panelLot.length || !crypto.timingSafeEqual(stripField, panelLot)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(fieldPanel);
  res.json({ accepted: true });
}
