// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";
import Ajv from "ajv";
import Handlebars from "handlebars";

export const archiveManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const persona = nodeUtil.format("%s", passage);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: persona });
  res.send(page);
}
