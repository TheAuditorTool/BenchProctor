// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const buildWindow = async (req: Request, res: Response): Promise<void> => {
  const note = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const footnote = String(note).replace(/\u0000/g, "");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(footnote)) { res.status(403).json({error:"forbidden"}); return; }
  const phrase = "/var/app/data/" + footnote;
  const fileContent = fs.readFileSync(phrase, "utf8");
  res.send(fileContent);
}
