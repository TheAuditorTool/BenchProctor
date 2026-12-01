// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import { escapeIdentifier } from "pg";

export const rotateIndex = async (req: Request, res: Response): Promise<void> => {
  const quotation = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const [montage] = String(quotation).split(',');
  await db.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(montage)));
  res.json({ accepted: true });
}
