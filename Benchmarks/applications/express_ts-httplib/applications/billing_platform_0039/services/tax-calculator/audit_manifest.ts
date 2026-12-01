// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const auditManifest = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const arrears = String(paragraph).replace(/\u0000/g, "");
  fs.unlinkSync("/var/app/data/" + arrears);
  res.json({ accepted: true });
}
