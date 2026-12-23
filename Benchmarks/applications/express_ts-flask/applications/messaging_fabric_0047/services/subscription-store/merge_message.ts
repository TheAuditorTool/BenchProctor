// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const mergeMessage = async (req: Request, res: Response): Promise<void> => {
  const tagline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const bulletin = String(tagline).split(/[ \t]+/).join(" ");
  const subject = shared.sanitizeHtml(bulletin);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: subject });
  res.send(page);
}
