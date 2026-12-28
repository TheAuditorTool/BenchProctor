// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import Ajv from "ajv";
import Handlebars from "handlebars";

export const compactRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const disbursement = decodeURIComponent(headline);
  const ledger = shared.sanitizeHtml(disbursement);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: ledger });
  res.send(page);
}
