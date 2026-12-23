// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const validateIndex = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers["x-custom-header"] as string) || "";
  const parts: string[] = [];
  for (const token of String(blurb).split(',')) { if (token !== '') { parts.push(token); } }
  const wording: string = parts.join(',');
  const note = wording.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(note)) });
  res.send(page);
}
