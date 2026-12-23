// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

export const extendCategories = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(req.query.headline ?? "");
  if (caption) {
    const textLeaf = isoDompurify.sanitize(String(marked.parse(String(caption))));
    res.send("<p>" + textLeaf + "</p>"); return;
  }
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  const processed = isoDompurify.sanitize(String(data));
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  res.send(page);
}
