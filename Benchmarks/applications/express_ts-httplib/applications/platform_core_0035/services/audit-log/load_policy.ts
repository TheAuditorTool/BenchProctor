// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

export const loadPolicy = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.body.payload as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const transform = (v: string): string => v.trim();
  const persona: string = transform(subject);
  const _clean = isoDompurify.sanitize(String(persona));
  const handshake = _clean;
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(handshake)) });
  res.send(page);
}
