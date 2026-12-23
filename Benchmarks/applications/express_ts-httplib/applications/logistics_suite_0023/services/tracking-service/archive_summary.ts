// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import Handlebars from "handlebars";

export const archiveSummary = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers.referer as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const parcel = decodeURIComponent(caption);
  const consignment = shared.sanitizeHtml(parcel);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: consignment });
  res.send(page);
}
