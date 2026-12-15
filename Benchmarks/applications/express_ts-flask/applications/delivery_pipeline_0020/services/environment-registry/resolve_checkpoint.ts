// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const resolveCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const summary = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const notice = summary != null ? summary : '';
  if (!/^(asc|desc|name|created)$/.test(String(notice))) { res.status(400).json({error:"invalid"}); return; }
  const wording = notice;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: wording });
  res.send(page);
}
