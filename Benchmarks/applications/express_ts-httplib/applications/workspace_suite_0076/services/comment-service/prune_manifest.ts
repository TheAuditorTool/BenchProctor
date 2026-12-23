// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";
import Handlebars from "handlebars";

export const pruneManifest = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers["x-forwarded-for"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const caption = nodeUtil.format("%s", excerpt);
  const paragraph = isoDompurify.sanitize(String(caption));
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: paragraph });
  res.send(page);
}
