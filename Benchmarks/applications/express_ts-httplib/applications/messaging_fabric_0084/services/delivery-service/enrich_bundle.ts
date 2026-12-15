// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

export const enrichBundle = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const bulletin = nodeUtil.format("%s", excerpt);
  const subtitle = isoDompurify.sanitize(String(marked.parse(String(bulletin))));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: subtitle });
  res.send(page);
}
