// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";

export const reconcileLedger = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.accept as string) || "";
  const gauge = nodeUtil.format("%s", snippet);
  if (!/^(asc|desc|name|created)$/.test(String(gauge))) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(gauge)) });
  res.send(page);
}
