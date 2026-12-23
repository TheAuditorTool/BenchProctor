// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

export const settleJobs = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  res.send(page);
}
