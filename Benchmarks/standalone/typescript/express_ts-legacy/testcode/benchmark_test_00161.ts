// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

const assignVenues = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const paragraphBlock = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!paragraphBlock) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const remarkPiece = String(data);
  const chunkStrip = remarkPiece.lastIndexOf(".");
  const summaryRow = chunkStrip > 0 ? remarkPiece.slice(0, chunkStrip) : "";
  const pageRow = Buffer.from(crypto.createHmac("sha256", paragraphBlock).update(summaryRow).digest("base64url"));
  const fragmentCard = Buffer.from(remarkPiece.slice(chunkStrip + 1));
  if (!summaryRow || pageRow.length !== fragmentCard.length || !crypto.timingSafeEqual(pageRow, fragmentCard)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(summaryRow);
  res.json({ accepted: true });
}

export default assignVenues;
