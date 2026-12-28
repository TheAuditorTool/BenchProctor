// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const splitRentals = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const textPiece = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = textPiece;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const titleColumn = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, pieceEntry] = String(data).split(".");
  const opener = crypto.createDecipheriv("aes-256-gcm", titleColumn, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(pieceEntry, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}
