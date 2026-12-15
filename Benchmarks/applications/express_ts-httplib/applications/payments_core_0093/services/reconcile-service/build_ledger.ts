// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import isoDompurify from "isomorphic-dompurify";
import Handlebars from "handlebars";

export const buildLedger = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const _clean = isoDompurify.sanitize(String(paragraph));
  const ledger = _clean;
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: ledger });
  res.send(page);
}
