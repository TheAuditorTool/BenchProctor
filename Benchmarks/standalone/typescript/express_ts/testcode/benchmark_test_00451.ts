// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import * as joi from "joi";
import * as jsYamlJsTypes from "js-yaml-js-types";

const finalizeArticles = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const tidyLeaf = (item: string): string => item.trim();
  const data: string = tidyLeaf(userInput);
  const recordTile = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!recordTile) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const segment = String(data);
  const detailPiece = segment.lastIndexOf(".");
  const topicLot = detailPiece > 0 ? segment.slice(0, detailPiece) : "";
  const sectionColumn = Buffer.from(crypto.createHmac("sha256", recordTile).update(topicLot).digest("base64url"));
  const pageBatch = Buffer.from(segment.slice(detailPiece + 1));
  if (!topicLot || sectionColumn.length !== pageBatch.length || !crypto.timingSafeEqual(sectionColumn, pageBatch)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpecs = jsYaml.loadAll(String(topicLot), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

export default finalizeArticles;
