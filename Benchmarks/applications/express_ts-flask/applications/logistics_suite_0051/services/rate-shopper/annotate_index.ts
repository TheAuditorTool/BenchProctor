// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";

export const annotateIndex = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body?.payload as string) || "";
  const consignment = nodeUtil.format("%s", caption);
  const parcel = consignment.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(parcel)) });
  res.send(page);
}
