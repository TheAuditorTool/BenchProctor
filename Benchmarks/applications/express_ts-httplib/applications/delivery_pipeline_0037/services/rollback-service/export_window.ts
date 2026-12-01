// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const exportWindow = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(synopsis);
  const summary: string = readInput();
  if (!/^(asc|desc|name|created)$/.test(String(summary))) { res.status(400).json({error:"invalid"}); return; }
  const headline = summary;
  fs.unlinkSync("/var/app/data/" + headline);
  res.json({ accepted: true });
}
