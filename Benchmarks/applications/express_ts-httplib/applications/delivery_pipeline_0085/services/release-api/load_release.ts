// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

export const loadRelease = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const notice = tagline != null ? tagline : '';
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: notice });
  res.send(page);
}
