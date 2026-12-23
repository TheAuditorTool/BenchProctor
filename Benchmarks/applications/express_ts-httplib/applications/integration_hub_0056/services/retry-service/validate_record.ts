// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as joi from "joi";
import Handlebars from "handlebars";

export const validateRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const blurb = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const handshake = blurb != null ? blurb : '';
  const summary = shared.renderMarkdown(handshake);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: summary });
  res.send(page);
}
