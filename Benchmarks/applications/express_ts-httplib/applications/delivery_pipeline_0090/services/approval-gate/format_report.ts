// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const formatReport = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body?.payload as string) || "";
  const transcript = remark != null ? remark : '';
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(transcript)) { res.status(400).json({error:"invalid"}); return; }
  const paragraph = transcript;
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(paragraph)) });
  res.send(page);
}
