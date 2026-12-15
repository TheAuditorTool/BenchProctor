// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

export const pruneManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const caption = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const remittance = nodeUtil.format("%s", caption);
  const _clean = shared.sanitizeHtml(remittance);
  const dunning = _clean;
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(dunning)) });
  res.send(page);
}
