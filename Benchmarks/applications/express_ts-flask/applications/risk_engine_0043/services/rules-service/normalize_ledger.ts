// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const normalizeLedger = async (req: Request, res: Response): Promise<void> => {
  const notice = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const grievance = "/var/app/data/" + path.basename(notice);
  fs.renameSync("/var/app/uploads/incoming.part", grievance);
  res.json({ accepted: true });
}
