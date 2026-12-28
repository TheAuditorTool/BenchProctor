// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";

export const restoreVendors = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const quoteSlip = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!quoteSlip) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const portionExtent = String(data);
  const piecePanel = portionExtent.lastIndexOf(".");
  const pageExtent = piecePanel > 0 ? portionExtent.slice(0, piecePanel) : "";
  const excerptPanel = Buffer.from(crypto.createHmac("sha256", quoteSlip).update(pageExtent).digest("base64url"));
  const recordSlip = Buffer.from(portionExtent.slice(piecePanel + 1));
  if (!pageExtent || excerptPanel.length !== recordSlip.length || !crypto.timingSafeEqual(excerptPanel, recordSlip)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(pageExtent);
  res.json({ accepted: true });
}
