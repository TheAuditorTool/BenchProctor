// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const reconcileThreshold = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.accept as string) || "";
  const _raw = phrase;
  const montage = (_raw && _raw.length > 0) ? _raw : 'default';
  const rendition = montage.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(rendition)) });
  res.send(page);
}
