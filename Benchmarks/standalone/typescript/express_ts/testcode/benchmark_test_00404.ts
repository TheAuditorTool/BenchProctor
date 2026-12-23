// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import * as joi from "joi";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const listGrants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((cell) => cell.trim()).join(",");
  const partField = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!partField) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const summary = String(data);
  const strip = summary.lastIndexOf(".");
  const page = strip > 0 ? summary.slice(0, strip) : "";
  const remarkUnit = Buffer.from(crypto.createHmac("sha256", partField).update(page).digest("base64url"));
  const snapshot = Buffer.from(summary.slice(strip + 1));
  if (!page || remarkUnit.length !== snapshot.length || !crypto.timingSafeEqual(remarkUnit, snapshot)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpecs = jsYaml.loadAll(String(page), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
