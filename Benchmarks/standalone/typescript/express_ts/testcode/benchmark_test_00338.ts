// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";
import * as zod from "zod";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const pinCarts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const remark = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!remark) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const pageBlock = String(data);
  const subject = pageBlock.lastIndexOf(".");
  const summary = subject > 0 ? pageBlock.slice(0, subject) : "";
  const strip = Buffer.from(crypto.createHmac("sha256", remark).update(summary).digest("base64url"));
  const fragmentLeaf = Buffer.from(pageBlock.slice(subject + 1));
  if (!summary || strip.length !== fragmentLeaf.length || !crypto.timingSafeEqual(strip, fragmentLeaf)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const reportSpec = jsYaml.load(String(summary), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
