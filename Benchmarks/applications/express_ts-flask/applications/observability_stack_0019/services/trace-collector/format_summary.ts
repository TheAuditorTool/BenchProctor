// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const formatSummary = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["user-agent"] as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(heading))) { res.status(400).json({error:"invalid"}); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: heading });
  res.send(page);
}
