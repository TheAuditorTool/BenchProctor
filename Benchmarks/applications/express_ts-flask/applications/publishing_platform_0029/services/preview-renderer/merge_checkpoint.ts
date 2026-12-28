// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const mergeCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body as string) || "";
  let byline;
  try { byline = JSON.parse(tagline).value || ""; }
  catch (e) { byline = String(tagline); }
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(byline)) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(byline)) });
  res.send(page);
}
