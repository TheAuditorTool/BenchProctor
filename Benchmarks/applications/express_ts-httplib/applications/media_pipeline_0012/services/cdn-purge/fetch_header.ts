// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import Handlebars from "handlebars";

export const fetchHeader = async (req: Request, res: Response): Promise<void> => {
  const passage = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const rendition = String(passage).replace(/\u0000/g, "");
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: rendition });
  res.send(page);
}
