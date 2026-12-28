// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const annotateHeader = async (req: Request, res: Response): Promise<void> => {
  const passage = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const tokens = String(passage).split(',').filter((t) => t.length > 0);
  const heading = tokens.join(' ');
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: heading });
  res.send(page);
}
