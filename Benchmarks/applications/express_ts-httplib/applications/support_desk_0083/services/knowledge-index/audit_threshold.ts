// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const auditThreshold = async (req: Request, res: Response): Promise<void> => {
  const snippet = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const grievance = snippet != null ? snippet : '';
  fs.writeFileSync("/var/uploads/" + grievance, "data");
  res.json({ accepted: true });
}
