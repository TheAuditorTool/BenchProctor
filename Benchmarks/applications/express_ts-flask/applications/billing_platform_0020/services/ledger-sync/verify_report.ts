// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

export const verifyReport = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.body as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const _raw = phrase;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  const arrears = shared.renderMarkdown(remittance);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(arrears)) });
  res.send(page);
}
