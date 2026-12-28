// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const verifyThreshold = async (req: Request, res: Response): Promise<void> => {
  const note = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const tokens = String(note).split(',').filter((t) => t.length > 0);
  const summary = tokens.join(' ');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(summary)) { res.status(400).json({error:"invalid"}); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: summary });
  res.send(page);
}
