// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const annotateSyndication = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(synopsis).split("\n").forEach(collect);
  const byline: string = lines.join("\n");
  fs.copyFileSync("/var/app/data/" + byline, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
