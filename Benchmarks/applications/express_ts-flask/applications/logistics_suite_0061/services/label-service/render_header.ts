// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const renderHeader = async (req: Request, res: Response): Promise<void> => {
  const subject = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const parcel = String(subject).split(/[ \t]+/).join(" ");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: parcel });
  res.send(page);
}
