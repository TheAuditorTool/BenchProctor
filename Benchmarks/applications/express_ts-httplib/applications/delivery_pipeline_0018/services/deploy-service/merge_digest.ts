// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";
import Handlebars from "handlebars";

export const mergeDigest = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.params.id as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const tagline = nodeUtil.format("%s", headline);
  const excerpt = isoDompurify.sanitize(String(tagline));
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: excerpt });
  res.send(page);
}
