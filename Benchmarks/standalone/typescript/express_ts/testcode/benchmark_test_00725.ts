// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";
import Ajv from "ajv";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const reassignReceipts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const remark = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!remark) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const portionStrip = String(data);
  const page = portionStrip.lastIndexOf(".");
  const summary = page > 0 ? portionStrip.slice(0, page) : "";
  const snapshot = Buffer.from(crypto.createHmac("sha256", remark).update(summary).digest("base64url"));
  const subjectSheet = Buffer.from(portionStrip.slice(page + 1));
  if (!summary || snapshot.length !== subjectSheet.length || !crypto.timingSafeEqual(snapshot, subjectSheet)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpecs = jsYaml.loadAll(String(summary), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
