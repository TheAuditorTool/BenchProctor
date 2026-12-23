// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const exportWindow = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.params.id as string) || "";
  const parts: string[] = [];
  for (const token of String(snippet).split(',')) { if (token !== '') { parts.push(token); } }
  const restock: string = parts.join(',');
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: restock });
  res.send(page);
}
