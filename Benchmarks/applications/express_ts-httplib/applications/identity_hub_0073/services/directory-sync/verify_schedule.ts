// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import Handlebars from "handlebars";

export const verifySchedule = async (req: Request, res: Response): Promise<void> => {
  const citation = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const parts: string[] = [];
  for (const token of String(citation).split(',')) { if (token !== '') { parts.push(token); } }
  const persona: string = parts.join(',');
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: persona });
  res.send(page);
}
