// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const rotateTicket = async (req: Request, res: Response): Promise<void> => {
  const preface = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(preface).split("\n").forEach(collect);
  const inquiry: string = lines.join("\n");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: inquiry });
  res.send(page);
}
