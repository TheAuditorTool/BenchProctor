// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const holdDiscounts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const outline = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(outline)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", outline);
  const resolveRecord = (noteLeaf: string): string => noteLeaf.trim();
  const data: string = resolveRecord(userInput);
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  res.send(page);
}
