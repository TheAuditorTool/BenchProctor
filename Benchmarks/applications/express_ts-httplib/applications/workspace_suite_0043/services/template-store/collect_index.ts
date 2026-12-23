// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const collectIndex = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body as string) || "";
  const footnote = String(note).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(footnote))) { res.status(400).json({error:"invalid"}); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: footnote });
  res.send(page);
}
