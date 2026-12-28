// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import Ajv from "ajv";
import * as jsYamlJsTypes from "js-yaml-js-types";

const reviewVehicles = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const column = userInput;
  const data = (column && column.length > 0) ? column : 'default';
  const pageUnit = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!pageUnit) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const pieceUnit = String(data);
  const outlinePiece = pieceUnit.lastIndexOf(".");
  const sentenceLine = outlinePiece > 0 ? pieceUnit.slice(0, outlinePiece) : "";
  const detailGroup = Buffer.from(crypto.createHmac("sha256", pageUnit).update(sentenceLine).digest("base64url"));
  const sentenceGroup = Buffer.from(pieceUnit.slice(outlinePiece + 1));
  if (!sentenceLine || detailGroup.length !== sentenceGroup.length || !crypto.timingSafeEqual(detailGroup, sentenceGroup)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpecs = jsYaml.loadAll(String(sentenceLine), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

export default reviewVehicles;
