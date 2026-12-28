// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const summarizeRecord = async (req: Request, res: Response): Promise<void> => {
  const subject = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const transform = (v: string): string => v.trim();
  const persona: string = transform(subject);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + persona);
  res.json({ accepted: true });
}
