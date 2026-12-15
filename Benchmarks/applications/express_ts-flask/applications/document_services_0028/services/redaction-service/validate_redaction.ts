// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const validateRedaction = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.referer as string) || "";
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(note)) });
  res.send(page);
}
