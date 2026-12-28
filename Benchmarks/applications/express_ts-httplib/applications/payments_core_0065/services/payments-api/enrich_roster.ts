// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const enrichRoster = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.params.id as string) || "";
  const remittance = decodeURIComponent(paragraph);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(remittance)) });
  res.send(page);
}
