// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const resolveProfile = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const handshake = String(subtitle).replace(/\u0000/g, "");
  fs.writeFileSync("/var/uploads/" + handshake, "data");
  res.json({ accepted: true });
}
