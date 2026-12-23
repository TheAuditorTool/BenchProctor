// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import Handlebars from "handlebars";

export const enrichLedger = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body?.payload as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: note });
  res.send(page);
}
