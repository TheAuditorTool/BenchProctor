// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const buildQuota = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(subtitle).split("\n").forEach(collect);
  const persona: string = lines.join("\n");
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + persona);
  res.json({ accepted: true });
}
