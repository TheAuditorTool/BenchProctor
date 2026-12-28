// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const auditBundle = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers["x-forwarded-for"] as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(synopsis))) { res.status(400).json({error:"invalid"}); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: synopsis });
  res.send(page);
}
