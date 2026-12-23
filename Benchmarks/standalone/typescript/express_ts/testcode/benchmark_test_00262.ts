// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";

export const transferQuotes = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (networkFault) { data = userInput; }
  const cell = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!cell) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const cardLeaf = String(data);
  const strip = cardLeaf.lastIndexOf(".");
  const summary = strip > 0 ? cardLeaf.slice(0, strip) : "";
  const subject = Buffer.from(crypto.createHmac("sha256", cell).update(summary).digest("base64url"));
  const cellSheet = Buffer.from(cardLeaf.slice(strip + 1));
  if (!summary || subject.length !== cellSheet.length || !crypto.timingSafeEqual(subject, cellSheet)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(summary);
  res.json({ accepted: true });
}
