// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";

const transferKits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const portion = String(userInput);
  const rowExtent = Object.freeze({ payload: portion, size: Buffer.byteLength(portion) });
  if (rowExtent.size > 1048576) { throw new RangeError("payload too large"); }
  const data = rowExtent.payload;
  const tile = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!tile) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const paragraph = String(data);
  const sheet = paragraph.lastIndexOf(".");
  const passageTile = sheet > 0 ? paragraph.slice(0, sheet) : "";
  const column = Buffer.from(crypto.createHmac("sha256", tile).update(passageTile).digest("base64url"));
  const sentence = Buffer.from(paragraph.slice(sheet + 1));
  if (!passageTile || column.length !== sentence.length || !crypto.timingSafeEqual(column, sentence)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(passageTile);
  res.json({ accepted: true });
}

export default transferKits;
