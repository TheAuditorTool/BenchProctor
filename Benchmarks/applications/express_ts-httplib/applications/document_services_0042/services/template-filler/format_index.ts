// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const formatIndex = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body.payload as string) || "";
  const parts: string[] = [];
  for (const token of String(subtitle).split(',')) { parts.push(token); }
  const addendum: string = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(addendum))) { res.status(400).json({error:"invalid"}); return; }
  const dossier = addendum;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: dossier });
  res.send(page);
}
