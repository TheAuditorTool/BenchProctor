// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import * as joi from "joi";
import { Router } from "express";
import * as jsYamlJsTypes from "js-yaml-js-types";

const transferShipments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = remark;
  const partStrip = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!partStrip) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const strip = String(data);
  const page = strip.lastIndexOf(".");
  const snapshot = page > 0 ? strip.slice(0, page) : "";
  const tileLine = Buffer.from(crypto.createHmac("sha256", partStrip).update(snapshot).digest("base64url"));
  const summary = Buffer.from(strip.slice(page + 1));
  if (!snapshot || tileLine.length !== summary.length || !crypto.timingSafeEqual(tileLine, summary)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpec = jsYaml.load(String(snapshot), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

const router = Router();
router.post("/transfer", transferShipments);
export default router;
