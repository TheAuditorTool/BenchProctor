// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const normalizeRecord = async (req: Request, res: Response): Promise<void> => {
  const citation = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const parts: string[] = [];
  for (const token of String(citation).split(',')) { if (token !== '') { parts.push(token); } }
  const memo: string = parts.join(',');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(memo)) { res.status(400).json({error:"invalid"}); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: memo });
  res.send(page);
}
