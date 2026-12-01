// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const rotateThreshold = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.params.id as string) || "";
  const bulletin = decodeURIComponent(caption);
  if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { res.status(400).json({error:"invalid"}); return; }
  const note = bulletin;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: note });
  res.send(page);
}
