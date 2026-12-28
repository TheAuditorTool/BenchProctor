// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

export const annotateReport = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.params.id as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const handshake = String(excerpt).replace(/\u0000/g, "");
  const passage = shared.renderMarkdown(handshake);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(passage)) });
  res.send(page);
}
