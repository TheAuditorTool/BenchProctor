// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const renderDigest = async (req: Request, res: Response): Promise<void> => {
  const passage = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const phrase = `${passage}`;
  const caption = path.resolve("/var/app/data", phrase);
  if (!caption.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(caption).on("error", () => res.status(404).end()).pipe(res); return;
}
