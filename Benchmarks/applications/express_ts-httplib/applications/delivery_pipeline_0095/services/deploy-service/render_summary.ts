// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

export const renderSummary = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const headline = String(passage).replace(/\u0000/g, "");
  const paragraph = isoDompurify.sanitize(String(marked.parse(String(headline))));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: paragraph });
  res.send(page);
}
