// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

const reopenExpenses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  res.send(page);
}

export default reopenExpenses;
