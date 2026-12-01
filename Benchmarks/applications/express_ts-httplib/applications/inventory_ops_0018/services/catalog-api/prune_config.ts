// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const pruneConfig = async (req: Request, res: Response): Promise<void> => {
  const transcript = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  let backorder;
  try { backorder = JSON.parse(transcript).value || ""; }
  catch (e) { backorder = String(transcript); }
  await db.query("SELECT * FROM users WHERE id = $1", [backorder]);
  res.json({ accepted: true });
}
