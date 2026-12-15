// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as joi from "joi";
import Handlebars from "handlebars";

export const archiveWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const notice = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const tokens = String(notice).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  const subject = shared.renderMarkdown(persona);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: subject });
  res.send(page);
}
