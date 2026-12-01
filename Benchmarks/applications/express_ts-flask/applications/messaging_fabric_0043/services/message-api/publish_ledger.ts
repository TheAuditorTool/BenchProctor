// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const publishLedger = async (req: Request, res: Response): Promise<void> => {
  const caption = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const bulletin = String(caption).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { res.status(400).json({error:"invalid"}); return; }
  const note = bulletin;
  const fileContent = fs.readFileSync("/var/app/data/" + note, "utf8");
  res.send(fileContent);
}
