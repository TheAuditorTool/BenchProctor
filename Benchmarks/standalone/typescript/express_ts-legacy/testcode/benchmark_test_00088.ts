// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import * as joi from "joi";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const publishLocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((piece) => piece.length > 0)[0] ?? "";
  const sheetPanel = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!sheetPanel) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const sheet = String(data);
  const column = sheet.lastIndexOf(".");
  const tile = column > 0 ? sheet.slice(0, column) : "";
  const remarkLine = Buffer.from(crypto.createHmac("sha256", sheetPanel).update(tile).digest("base64url"));
  const paragraph = Buffer.from(sheet.slice(column + 1));
  if (!tile || remarkLine.length !== paragraph.length || !crypto.timingSafeEqual(remarkLine, paragraph)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpecs = jsYaml.loadAll(String(tile), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
