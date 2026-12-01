// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const resolveCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body?.payload as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(note);
  const footnote: string = readInput();
  if (!/^(asc|desc|name|created)$/.test(String(footnote))) { res.status(400).json({error:"invalid"}); return; }
  const preface = footnote;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: preface });
  res.send(page);
}
