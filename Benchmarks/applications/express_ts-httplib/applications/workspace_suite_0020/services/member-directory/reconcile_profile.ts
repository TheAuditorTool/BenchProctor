// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const reconcileProfile = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.params.id as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(heading);
  const excerpt: string = readInput();
  if (!/^(asc|desc|name|created)$/.test(String(excerpt))) { res.status(400).json({error:"invalid"}); return; }
  const snippet = excerpt;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: snippet });
  res.send(page);
}
