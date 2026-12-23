// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

export const buildShipment = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers["x-forwarded-for"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const parts: string[] = [];
  for (const token of String(preface).split(',')) { if (token !== '') { parts.push(token); } }
  const consignment: string = parts.join(',');
  const parcel = shared.sanitizeHtml(consignment);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: parcel });
  res.send(page);
}
