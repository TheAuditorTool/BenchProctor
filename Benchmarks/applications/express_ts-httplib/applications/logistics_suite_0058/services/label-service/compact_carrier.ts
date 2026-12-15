// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";

export const compactCarrier = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.body.payload as string) || "";
  const parcel = nodeUtil.format("%s", phrase);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(parcel)) });
  res.send(page);
}
