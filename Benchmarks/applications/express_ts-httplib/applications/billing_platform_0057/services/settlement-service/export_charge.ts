// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

export const exportCharge = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const dunning = isoDompurify.sanitize(String(marked.parse(String(caption))));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: dunning });
  res.send(page);
}
