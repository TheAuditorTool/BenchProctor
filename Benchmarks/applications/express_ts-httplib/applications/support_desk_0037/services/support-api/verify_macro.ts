// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

export const verifyMacro = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers.accept as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const inquiry = nodeUtil.format("%s", tagline);
  const _clean = isoDompurify.sanitize(String(inquiry));
  const grievance = _clean;
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(grievance)) });
  res.send(page);
}
