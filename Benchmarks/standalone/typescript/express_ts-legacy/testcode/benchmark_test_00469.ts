// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import Ajv from "ajv";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const confirmFulfillments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const piece = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!piece) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const detailPart = String(userInput);
  const phraseSlip = detailPart.lastIndexOf(".");
  const postingPage = phraseSlip > 0 ? detailPart.slice(0, phraseSlip) : "";
  const passageStack = Buffer.from(crypto.createHmac("sha256", piece).update(postingPage).digest("base64url"));
  const outlineSheet = Buffer.from(detailPart.slice(phraseSlip + 1));
  if (!postingPage || passageStack.length !== outlineSheet.length || !crypto.timingSafeEqual(passageStack, outlineSheet)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpecs = jsYaml.loadAll(String(postingPage), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
