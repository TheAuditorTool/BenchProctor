// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const auditPolicy = async (req: Request, res: Response): Promise<void> => {
  const snippet = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const received = { value: String(snippet), receivedAt: Date.now() };
  const { value: voucher } = received;
  const resolved = path.resolve("/var/app/data", voucher);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const backorder = resolved;
  const fileContent = fs.readFileSync(backorder, "utf8");
  res.send(fileContent);
}
