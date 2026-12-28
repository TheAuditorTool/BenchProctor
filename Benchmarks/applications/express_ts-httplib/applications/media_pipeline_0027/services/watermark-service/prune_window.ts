// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const pruneWindow = async (req: Request, res: Response): Promise<void> => {
  const subject = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  let montage;
  try { montage = JSON.parse(subject).value || subject; }
  catch (e) { montage = subject; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + montage);
  res.json({ accepted: true });
}
