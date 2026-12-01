// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const resolveSnapshot = async (req: Request, res: Response): Promise<void> => {
  const transcript = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const inquiry = transcript != null ? transcript : '';
  const resolved = path.resolve("/var/app/data", inquiry);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = resolved;
  const fileContent = fs.readFileSync(grievance, "utf8");
  res.send(fileContent);
}
