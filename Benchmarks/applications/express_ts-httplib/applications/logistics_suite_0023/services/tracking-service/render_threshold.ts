// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const renderThreshold = async (req: Request, res: Response): Promise<void> => {
  const caption = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const parcel: string = normalize(caption);
  if (!/^(asc|desc|name|created)$/.test(String(parcel))) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + parcel, "data");
  res.json({ accepted: true });
}
