// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const verifySchedule = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.body as string) || "";
  const parts: string[] = [];
  for (const token of String(subject).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance: string = parts.join(',');
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(remittance)) });
  res.send(page);
}
