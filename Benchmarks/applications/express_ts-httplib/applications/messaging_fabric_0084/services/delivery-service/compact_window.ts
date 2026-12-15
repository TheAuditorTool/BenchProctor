// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const compactWindow = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const bulletin: string = normalize(excerpt);
  const subtitle = "/var/app/data/" + path.basename(bulletin);
  fs.createReadStream(subtitle).on("error", () => res.status(404).end()).pipe(res); return;
}
