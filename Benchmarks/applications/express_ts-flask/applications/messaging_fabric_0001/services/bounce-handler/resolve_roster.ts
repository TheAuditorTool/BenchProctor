// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const resolveRoster = async (req: Request, res: Response): Promise<void> => {
  const footnote = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(footnote);
  const bulletin: string = readInput();
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: bulletin });
  res.send(page);
}
