// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const exportLedger = async (req: Request, res: Response): Promise<void> => {
  const remark = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  if (!/^(asc|desc|name|created)$/.test(String(remark))) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + remark, "utf8");
  res.send(fileContent);
}
