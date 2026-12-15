// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const summarizeRecord = async (req: Request, res: Response): Promise<void> => {
  const caption = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(caption).split("\n").forEach(collect);
  const bulletin: string = lines.join("\n");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(bulletin)) { res.status(400).json({error:"invalid"}); return; }
  const summary = bulletin;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: summary });
  res.send(page);
}
