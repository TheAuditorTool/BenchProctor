// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const resolveWaybill = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.body.payload as string) || "";
  const transform = (v: string): string => v.trim();
  const consignment: string = transform(footnote);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(consignment)) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(consignment)) });
  res.send(page);
}
