// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const archiveIndex = async (req: Request, res: Response): Promise<void> => {
  const blurb = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const consignment = blurb != null ? blurb : '';
  if (!/^(asc|desc|name|created)$/.test(String(consignment))) { res.status(400).json({error:"invalid"}); return; }
  const parcel = consignment;
  fs.unlinkSync("/var/app/data/" + parcel);
  res.json({ accepted: true });
}
