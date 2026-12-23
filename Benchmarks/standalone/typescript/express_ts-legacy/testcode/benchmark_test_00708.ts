// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";
import * as zod from "zod";
import * as jsYamlJsTypes from "js-yaml-js-types";

const priceTerms = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const portion = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!portion) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const paragraphUnit = String(data);
  const sheet = paragraphUnit.lastIndexOf(".");
  const tile = sheet > 0 ? paragraphUnit.slice(0, sheet) : "";
  const piece = Buffer.from(crypto.createHmac("sha256", portion).update(tile).digest("base64url"));
  const cardGroup = Buffer.from(paragraphUnit.slice(sheet + 1));
  if (!tile || piece.length !== cardGroup.length || !crypto.timingSafeEqual(piece, cardGroup)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpecs = jsYaml.loadAll(String(tile), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

export default priceTerms;
