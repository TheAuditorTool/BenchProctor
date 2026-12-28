// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const auditProfile = async (req: Request, res: Response): Promise<void> => {
  const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const tokens = String(note).split(',').filter((t) => t.length > 0);
  const footnote = tokens.join(' ');
  const phrase = shared.sanitizeHtml(footnote);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + phrase + "</section>"); return;
}
