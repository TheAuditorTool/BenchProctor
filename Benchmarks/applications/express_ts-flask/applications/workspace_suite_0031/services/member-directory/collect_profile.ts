// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import Handlebars from "handlebars";

export const collectProfile = async (req: Request, res: Response): Promise<void> => {
  const caption = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const synopsis = nodeUtil.format("%s", caption);
  const snippet = shared.sanitizeHtml(synopsis);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: snippet });
  res.send(page);
}
