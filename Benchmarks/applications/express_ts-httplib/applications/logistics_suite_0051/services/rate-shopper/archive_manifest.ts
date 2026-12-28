// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import Handlebars from "handlebars";

export const archiveManifest = async (req: Request, res: Response): Promise<void> => {
  const caption = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  let consignment;
  try { consignment = JSON.parse(caption).value || ""; }
  catch (e) { consignment = String(caption); }
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: consignment });
  res.send(page);
}
