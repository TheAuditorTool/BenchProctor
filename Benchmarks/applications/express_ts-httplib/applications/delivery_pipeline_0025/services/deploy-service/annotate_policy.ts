// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const annotatePolicy = async (req: Request, res: Response): Promise<void> => {
  const note = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const parts: string[] = [];
  for (const token of String(note).split(',')) { parts.push(token); }
  const footnote: string = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(footnote))) { res.status(400).json({error:"invalid"}); return; }
  const preface = footnote;
  await db.query("SELECT * FROM users ORDER BY " + preface);
  res.json({ accepted: true });
}
