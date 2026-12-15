// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const auditBundle = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const backorder: string = normalize(heading);
  if (!/^(asc|desc|name|created)$/.test(String(backorder))) { res.status(400).json({error:"invalid"}); return; }
  const voucher = backorder;
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(voucher)) });
  res.send(page);
}
