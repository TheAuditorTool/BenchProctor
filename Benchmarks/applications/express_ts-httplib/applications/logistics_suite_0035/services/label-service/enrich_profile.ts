// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const enrichProfile = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers["user-agent"] as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(phrase))) { res.status(400).json({error:"invalid"}); return; }
  const consignment = phrase;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: consignment });
  res.send(page);
}
