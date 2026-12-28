// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const reconcileSummary = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body as string) || "";
  let byline;
  try { byline = JSON.parse(preface).value || ""; }
  catch (e) { byline = String(preface); }
  const addendum = byline.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(addendum)) });
  res.send(page);
}
