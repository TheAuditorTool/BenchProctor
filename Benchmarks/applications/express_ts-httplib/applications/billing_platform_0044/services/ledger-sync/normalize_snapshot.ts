// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const normalizeSnapshot = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const remittance = String(paragraph).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + remittance);
  res.json({ accepted: true });
}
