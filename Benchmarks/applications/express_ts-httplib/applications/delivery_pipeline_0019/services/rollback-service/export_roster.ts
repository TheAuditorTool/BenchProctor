// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

export const exportRoster = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers["user-agent"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const parts: string[] = [];
  for (const token of String(memo).split(',')) { if (token !== '') { parts.push(token); } }
  const subject: string = parts.join(',');
  const summary = shared.renderMarkdown(subject);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: summary });
  res.send(page);
}
