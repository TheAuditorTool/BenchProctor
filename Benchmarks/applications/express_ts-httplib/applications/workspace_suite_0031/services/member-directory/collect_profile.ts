// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const collectProfile = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers["x-forwarded-for"] as string) || "";
  const synopsis = String(caption).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(synopsis))) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(synopsis)) });
  res.send(page);
}
