// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const compactProfile = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.params.id as string) || "";
  const rendition = decodeURIComponent(subject);
  if (!/^(asc|desc|name|created)$/.test(String(rendition))) { res.status(400).json({error:"invalid"}); return; }
  const montage = rendition;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: montage });
  res.send(page);
}
