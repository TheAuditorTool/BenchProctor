// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const publishCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const notice = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const chunks: string[] = [];
  chunks.push(String(notice));
  const backorder = chunks.join("");
  const restock = "/var/app/data/" + path.basename(backorder);
  fs.renameSync("/var/app/uploads/incoming.part", restock);
  res.json({ accepted: true });
}
