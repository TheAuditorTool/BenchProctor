// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

export const buildProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const memo = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: memo });
  res.send(page);
}
