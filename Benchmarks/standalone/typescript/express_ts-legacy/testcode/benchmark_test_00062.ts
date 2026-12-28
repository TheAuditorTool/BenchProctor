// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const estimateLeases = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const topic: string[] = [];
  for (const pageCard of String(userInput).split(',')) { if (pageCard !== '') { topic.push(pageCard); } }
  const data: string = topic.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const strip = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const panelStack = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const [ivHex, sealedHex, segmentStack] = String(data).split(".");
  const outlineStrip = crypto.createHmac("sha256", panelStack).update(Buffer.concat([Buffer.from(ivHex, "hex"), Buffer.from(sealedHex, "hex")])).digest();
  const phrasePiece = Buffer.from(segmentStack, "hex");
  if (phrasePiece.length !== outlineStrip.length || !crypto.timingSafeEqual(phrasePiece, outlineStrip)) { res.status(400).json({ error: "bad record" }); return; return; }
  const opener = crypto.createDecipheriv("aes-256-cbc", strip, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}
