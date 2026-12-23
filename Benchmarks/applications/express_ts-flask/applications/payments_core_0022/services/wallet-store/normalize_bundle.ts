// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const normalizeBundle = async (req: Request, res: Response): Promise<void> => {
  const subject = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const fields = new Map([["value", String(subject)]]);
  const ledger = fields.get("value") ?? "";
  fs.writeFileSync("/var/uploads/" + ledger, "data");
  res.json({ accepted: true });
}
