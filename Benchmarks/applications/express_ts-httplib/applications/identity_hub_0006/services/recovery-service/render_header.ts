// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

export const renderHeader = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers["user-agent"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const persona = excerpt != null ? excerpt : '';
  const _clean = isoDompurify.sanitize(String(persona));
  const wording = _clean;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: wording });
  res.send(page);
}
