// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const reconcileRoster = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers["x-forwarded-for"] as string) || "";
  const remittance = memo != null ? memo : '';
  if (!/^(asc|desc|name|created)$/.test(String(remittance))) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(remittance)) });
  res.send(page);
}
