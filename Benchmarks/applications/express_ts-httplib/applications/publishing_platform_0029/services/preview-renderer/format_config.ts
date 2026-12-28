// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const formatConfig = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const byline: string = normalize(tagline);
  if (!/^(asc|desc|name|created)$/.test(String(byline))) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(byline)) });
  res.send(page);
}
