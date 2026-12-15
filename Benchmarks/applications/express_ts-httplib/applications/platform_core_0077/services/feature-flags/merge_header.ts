// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const mergeHeader = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.params.id as string) || "";
  const parts: string[] = [];
  for (const token of String(subtitle).split(',')) { if (token !== '') { parts.push(token); } }
  const persona: string = parts.join(',');
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: persona });
  res.send(page);
}
