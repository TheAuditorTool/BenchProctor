// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import Handlebars from "handlebars";

export const publishSnapshot = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.referer as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const rendition = String(memo).replace(/\u0000/g, "");
  const montage = isoDompurify.sanitize(String(marked.parse(String(rendition))));
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: montage });
  res.send(page);
}
