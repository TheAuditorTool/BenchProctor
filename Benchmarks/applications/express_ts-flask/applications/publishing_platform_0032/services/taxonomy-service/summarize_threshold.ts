// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const summarizeThreshold = async (req: Request, res: Response): Promise<void> => {
  const subject = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const chunks: string[] = [];
  chunks.push(String(subject));
  const byline = chunks.join("");
  const addendum = path.resolve("/var/app/data", byline);
  if (!addendum.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(addendum).on("error", () => res.status(404).end()).pipe(res); return;
}
