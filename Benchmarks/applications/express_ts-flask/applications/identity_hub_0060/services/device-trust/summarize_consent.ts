// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const summarizeConsent = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers["x-custom-header"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const _raw = paragraph;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  const blurb = shared.sanitizeHtml(persona);
  res.send("<div>" + blurb + "</div>");
}
