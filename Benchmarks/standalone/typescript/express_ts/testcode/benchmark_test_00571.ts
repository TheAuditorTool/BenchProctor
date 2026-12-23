// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";
import { Router } from "express";

const scheduleRosters = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  function deliverSheet(snapshot: string): string { return snapshot.normalize("NFC"); }
  const data: string = deliverSheet(userInput);
  const cardUnit = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!cardUnit) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const remark = String(data);
  const page = remark.lastIndexOf(".");
  const summary = page > 0 ? remark.slice(0, page) : "";
  const fragmentUnit = Buffer.from(crypto.createHmac("sha256", cardUnit).update(summary).digest("base64url"));
  const strip = Buffer.from(remark.slice(page + 1));
  if (!summary || fragmentUnit.length !== strip.length || !crypto.timingSafeEqual(fragmentUnit, strip)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(summary);
  res.json({ accepted: true });
}

const router = Router();
router.post("/schedule", scheduleRosters);
export default router;
