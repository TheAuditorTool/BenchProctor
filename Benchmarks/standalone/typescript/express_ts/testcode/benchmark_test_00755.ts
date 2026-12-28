// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import Ajv from "ajv";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const rateReservations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const parts: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data: string = parts.join(',');
  const columnSlip = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!columnSlip) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const passageCard = String(data);
  const subjectSheet = passageCard.lastIndexOf(".");
  const captionGroup = subjectSheet > 0 ? passageCard.slice(0, subjectSheet) : "";
  const draftRow = Buffer.from(crypto.createHmac("sha256", columnSlip).update(captionGroup).digest("base64url"));
  const contentBatch = Buffer.from(passageCard.slice(subjectSheet + 1));
  if (!captionGroup || draftRow.length !== contentBatch.length || !crypto.timingSafeEqual(draftRow, contentBatch)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpec = jsYaml.load(String(captionGroup), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
