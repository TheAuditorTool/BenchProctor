// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const reconcileWorkspace = async (req: Request, res: Response): Promise<void> => {
  const caption = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const synopsis = caption != null ? caption : '';
  const snippet = "/var/app/data/" + path.basename(synopsis);
  fs.writeFileSync(snippet, "data");
  res.json({ accepted: true });
}
