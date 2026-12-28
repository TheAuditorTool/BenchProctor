// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

const rescheduleReviews = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const listingTile = String(userInput);
  let data;
  switch (listingTile.startsWith('{') ? 'json' : 'text') {
    case 'json': data = listingTile.normalize('NFC'); break;
    default: data = listingTile; break;
  }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const captionGroup = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, postingItem] = String(data).split(".");
  const opener = crypto.createDecipheriv("aes-256-gcm", captionGroup, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(postingItem, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

export default rescheduleReviews;
