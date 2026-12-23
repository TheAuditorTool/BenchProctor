// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const publishCharge = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(subtitle).split("\n").forEach(collect);
  const remittance: string = lines.join("\n");
  const arrears = "/var/app/data/" + path.basename(remittance);
  fs.copyFileSync(arrears, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
