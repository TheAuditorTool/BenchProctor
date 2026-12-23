// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const rotateDigest = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  let backorder;
  try { backorder = JSON.parse(paragraph).value || ""; }
  catch (e) { backorder = String(paragraph); }
  const voucher = "/var/app/data/" + path.basename(backorder);
  fs.renameSync("/var/app/uploads/incoming.part", voucher);
  res.json({ accepted: true });
}
