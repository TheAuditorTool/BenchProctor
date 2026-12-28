// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";

export const annotateManifest = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers.referer as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const montage = nodeUtil.format("%s", remark);
  const rendition = shared.renderMarkdown(montage);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(rendition)) });
  res.send(page);
}
