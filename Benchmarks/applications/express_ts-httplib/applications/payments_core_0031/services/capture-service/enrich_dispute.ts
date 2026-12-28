// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as joi from "joi";
import Handlebars from "handlebars";

export const enrichDispute = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const notice = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const transform = (v: string): string => v.trim();
  const disbursement: string = transform(notice);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: disbursement });
  res.send(page);
}
