// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const annotateReceipt = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["x-custom-header"] as string) || "";
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(passage)) });
  res.send(page);
}
