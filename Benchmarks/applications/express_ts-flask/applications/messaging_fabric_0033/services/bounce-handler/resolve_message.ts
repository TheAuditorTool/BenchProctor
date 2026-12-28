// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const resolveMessage = async (req: Request, res: Response): Promise<void> => {
  const headline = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const bulletin = headline != null ? headline : '';
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + String(bulletin).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"); return;
}
