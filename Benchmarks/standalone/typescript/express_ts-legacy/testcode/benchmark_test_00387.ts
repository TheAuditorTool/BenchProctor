// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import Ajv from "ajv";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const confirmTickets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (readError) { data = String(userInput); }
  const piece = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!piece) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const tileCard = String(data);
  const sentence = tileCard.lastIndexOf(".");
  const column = sentence > 0 ? tileCard.slice(0, sentence) : "";
  const paragraph = Buffer.from(crypto.createHmac("sha256", piece).update(column).digest("base64url"));
  const topicExtent = Buffer.from(tileCard.slice(sentence + 1));
  if (!column || paragraph.length !== topicExtent.length || !crypto.timingSafeEqual(paragraph, topicExtent)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpec = jsYaml.load(String(column), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
