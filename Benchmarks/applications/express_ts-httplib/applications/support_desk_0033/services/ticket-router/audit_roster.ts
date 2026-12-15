// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as joi from "joi";
import Handlebars from "handlebars";

export const auditRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const inquiry = decodeURIComponent(tagline);
  const _clean = isoDompurify.sanitize(String(inquiry));
  const grievance = _clean;
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: grievance });
  res.send(page);
}
