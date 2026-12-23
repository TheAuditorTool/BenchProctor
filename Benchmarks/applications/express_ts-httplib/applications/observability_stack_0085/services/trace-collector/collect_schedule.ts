// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import Handlebars from "handlebars";

export const collectSchedule = async (req: Request, res: Response): Promise<void> => {
  const memo = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const gauge = nodeUtil.format("%s", memo);
  const cohort = shared.renderMarkdown(gauge);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: cohort });
  res.send(page);
}
