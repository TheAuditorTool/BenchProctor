// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as nodeUtil from "util";

export const pruneRecord = async (req: Request, res: Response): Promise<void> => {
  const caption = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const headline = nodeUtil.format("%s", caption);
  fs.unlinkSync("/var/app/data/" + headline);
  res.json({ accepted: true });
}
