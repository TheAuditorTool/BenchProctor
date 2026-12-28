// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import Handlebars from "handlebars";

export const pruneRecord = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.params.id as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const byline = decodeURIComponent(synopsis);
  const addendum = shared.sanitizeHtml(byline);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: addendum });
  res.send(page);
}
