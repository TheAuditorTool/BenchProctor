// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import Handlebars from "handlebars";

export const reconcileReservation = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers.accept as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const tokens = String(remark).split(',').filter((t) => t.length > 0);
  const restock = tokens.join(' ');
  const backorder = shared.sanitizeHtml(restock);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: backorder });
  res.send(page);
}
