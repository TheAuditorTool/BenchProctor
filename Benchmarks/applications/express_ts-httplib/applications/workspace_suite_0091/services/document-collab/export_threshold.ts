// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import Handlebars from "handlebars";

export const exportThreshold = async (req: Request, res: Response): Promise<void> => {
  const note = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const heading = nodeUtil.format("%s", note);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: heading });
  res.send(page);
}
