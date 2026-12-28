// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const reconcileWindow = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["user-agent"] as string) || "";
  const parts: string[] = [];
  for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
  const cohort: string = parts.join(',');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(cohort)) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(cohort)) });
  res.send(page);
}
