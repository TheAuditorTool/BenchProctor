// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as joi from "joi";
import Handlebars from "handlebars";

export const summarizeDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const transcript = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const _raw = transcript;
  const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
  const voucher = shared.sanitizeHtml(backorder);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: voucher });
  res.send(page);
}
