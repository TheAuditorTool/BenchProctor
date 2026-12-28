// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const formatCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const summary = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const verdict = shared.sanitizeHtml(summary);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: verdict });
  res.send(page);
}
