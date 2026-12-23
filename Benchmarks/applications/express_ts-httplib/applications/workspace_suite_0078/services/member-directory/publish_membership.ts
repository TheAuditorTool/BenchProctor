// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const publishMembership = async (req: Request, res: Response): Promise<void> => {
  const quotation = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const _raw = quotation;
  const citation = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(citation)) { res.status(400).json({error:"invalid"}); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: citation });
  res.send(page);
}
