// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const loadReport = async (req: Request, res: Response): Promise<void> => {
  const phrase = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const [montage] = String(phrase).split(',');
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: montage });
  res.send(page);
}
