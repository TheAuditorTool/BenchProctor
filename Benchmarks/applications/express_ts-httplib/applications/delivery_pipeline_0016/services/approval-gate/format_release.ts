// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

export const formatRelease = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.body.payload as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const summary = String(synopsis).replace(/\u0000/g, "");
  const caption = shared.sanitizeHtml(summary);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(caption)) });
  res.send(page);
}
