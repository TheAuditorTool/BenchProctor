// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import Ajv from "ajv";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const rescheduleWorkorders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const column: string[] = [];
  const extendUnit = (quoteRow: string): void => { column.push(quoteRow); };
  String(userInput).split("\n").forEach(extendUnit);
  const data: string = column.join("\n");
  const sample = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!sample) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const topic = String(data);
  const textPage = topic.lastIndexOf(".");
  const itemColumn = textPage > 0 ? topic.slice(0, textPage) : "";
  const sheetPart = Buffer.from(crypto.createHmac("sha256", sample).update(itemColumn).digest("base64url"));
  const detailCard = Buffer.from(topic.slice(textPage + 1));
  if (!itemColumn || sheetPart.length !== detailCard.length || !crypto.timingSafeEqual(sheetPart, detailCard)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpec = jsYaml.load(String(itemColumn), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
