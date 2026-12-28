// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

export const summarizeManifest = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers["x-custom-header"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const _raw = subject;
  const montage = (_raw && _raw.length > 0) ? _raw : 'default';
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(montage)) });
  res.send(page);
}
