// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";

export const trackDiscounts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(shared.renderMarkdown(caption)); return; }
  const data = nodeUtil.format("%s", userInput);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}
