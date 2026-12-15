// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const exportProfile = async (req: Request, res: Response): Promise<void> => {
  const snippet = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  let note;
  try { note = JSON.parse(snippet).value || ""; }
  catch (e) { note = String(snippet); }
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(note)) { res.status(400).json({error:"invalid"}); return; }
  const citation = note;
  fs.createReadStream("/var/app/data/" + citation).on("error", () => res.status(404).end()).pipe(res); return;
}
