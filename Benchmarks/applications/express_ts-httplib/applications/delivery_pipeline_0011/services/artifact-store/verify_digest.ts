// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

export const verifyDigest = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body?.payload as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  let phrase;
  try { phrase = JSON.parse(passage).value || ""; }
  catch (e) { phrase = String(passage); }
  const caption = shared.sanitizeHtml(phrase);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(caption)) });
  res.send(page);
}
