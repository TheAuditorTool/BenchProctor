// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const reconcileCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const snippet = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const restock = snippet != null ? snippet : '';
  const backorder = path.resolve("/var/app/data", restock);
  if (!backorder.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(backorder, "utf8");
  res.send(fileContent);
}
