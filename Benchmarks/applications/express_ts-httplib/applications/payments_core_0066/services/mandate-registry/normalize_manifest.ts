// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const normalizeManifest = async (req: Request, res: Response): Promise<void> => {
  const headline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const _raw = headline;
  const disbursement = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(disbursement))) { res.status(400).json({error:"invalid"}); return; }
  const ledger = disbursement;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: ledger });
  res.send(page);
}
