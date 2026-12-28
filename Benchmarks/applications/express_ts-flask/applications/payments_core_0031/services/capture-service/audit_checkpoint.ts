// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const auditCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const notice = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const disbursement = [String(notice), ""].filter((item) => item.length > 0)[0] ?? "";
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(disbursement)) { res.status(403).json({error:"forbidden"}); return; }
  const remittance = "/var/app/data/" + disbursement;
  const fileContent = fs.readFileSync(remittance, "utf8");
  res.send(fileContent);
}
