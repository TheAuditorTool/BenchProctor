// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as joi from "joi";
import Handlebars from "handlebars";

export const rotateProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const excerpt = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const consignment = excerpt != null ? excerpt : '';
  const parcel = shared.renderMarkdown(consignment);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: parcel });
  res.send(page);
}
