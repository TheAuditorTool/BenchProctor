// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as joi from "joi";
import Handlebars from "handlebars";

export const exportManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const blurb = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const handshake = nodeUtil.format("%s", blurb);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: handshake });
  res.send(page);
}
