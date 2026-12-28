// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const prioritizeBudgets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = userInput != null ? userInput : '';
  const subjectBatch = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!subjectBatch) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const slot = String(data);
  const record = slot.lastIndexOf(".");
  const noticeLine = record > 0 ? slot.slice(0, record) : "";
  const phraseColumn = Buffer.from(crypto.createHmac("sha256", subjectBatch).update(noticeLine).digest("base64url"));
  const remarkEntry = Buffer.from(slot.slice(record + 1));
  if (!noticeLine || phraseColumn.length !== remarkEntry.length || !crypto.timingSafeEqual(phraseColumn, remarkEntry)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpec = jsYaml.load(String(noticeLine), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
