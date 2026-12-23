// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import Handlebars from "handlebars";

export const archiveWindow = async (req: Request, res: Response): Promise<void> => {
  const snippet = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const note = String(snippet).replace(/\u0000/g, "");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: note });
  res.send(page);
}
