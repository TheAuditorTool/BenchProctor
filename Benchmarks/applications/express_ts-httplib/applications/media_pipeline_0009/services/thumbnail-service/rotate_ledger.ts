// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as joi from "joi";

export const rotateLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const rendition = tagline != null ? tagline : '';
  const montage = shared.renderMarkdown(rendition);
  res.send("<div>" + montage + "</div>");
}
