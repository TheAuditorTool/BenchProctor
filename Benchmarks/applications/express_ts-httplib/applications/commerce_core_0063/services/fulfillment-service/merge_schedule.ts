// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

export const mergeSchedule = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body?.payload as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const voucher = snippet != null ? snippet : '';
  const backorder = shared.renderMarkdown(voucher);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: backorder });
  res.send(page);
}
