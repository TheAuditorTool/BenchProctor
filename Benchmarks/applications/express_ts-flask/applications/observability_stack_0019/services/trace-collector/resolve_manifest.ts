// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

export const resolveManifest = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  function normalize(value: string): string { return value.normalize("NFC"); }
  const cohort: string = normalize(heading);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(cohort)) });
  res.send(page);
}
