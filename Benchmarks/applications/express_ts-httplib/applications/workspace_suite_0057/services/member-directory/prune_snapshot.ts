// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const pruneSnapshot = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers["x-forwarded-for"] as string) || "";
  const summary = String(note).replace(/\u0000/g, "");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(summary)) });
  res.send(page);
}
