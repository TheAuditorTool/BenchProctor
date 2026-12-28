// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

const reconcileEstimates = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const subtitleParam = String(req.query.subtitle ?? "");
  if (subtitleParam) {
    const snapshot = subtitleParam.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    res.send("<p>" + snapshot + "</p>"); return;
  }
  function reshapeBatch(partBlock: string): string { return partBlock.normalize("NFC"); }
  const data: string = reshapeBatch(userInput);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

export default reconcileEstimates;
