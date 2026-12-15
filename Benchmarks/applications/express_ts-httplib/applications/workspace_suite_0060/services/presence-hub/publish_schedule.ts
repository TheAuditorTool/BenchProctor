// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const publishSchedule = async (req: Request, res: Response): Promise<void> => {
  const remark = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const fields = new Map([["value", String(remark)]]);
  const headline = fields.get("value") ?? "";
  const caption = "/var/app/data/" + path.basename(headline);
  fs.writeFileSync(caption, "data");
  res.json({ accepted: true });
}
