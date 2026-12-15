// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const pruneRecord = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const handshake = String(synopsis).split(",").map((part) => part.trim()).join(",");
  fs.writeFileSync("/var/uploads/" + handshake, "data");
  res.json({ accepted: true });
}
