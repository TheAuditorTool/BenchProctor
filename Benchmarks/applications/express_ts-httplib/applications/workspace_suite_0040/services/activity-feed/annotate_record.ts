// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

export const annotateRecord = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers["x-forwarded-for"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const note = snippet != null ? snippet : '';
  const _clean = shared.sanitizeHtml(note);
  const citation = _clean;
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(citation)) });
  res.send(page);
}
