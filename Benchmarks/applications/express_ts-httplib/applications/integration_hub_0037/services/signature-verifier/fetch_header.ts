// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const fetchHeader = async (req: Request, res: Response): Promise<void> => {
  const heading = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const handshake = [String(heading), ""].filter((item) => item.length > 0)[0] ?? "";
  const preface = "/var/app/data/" + path.basename(handshake);
  fs.copyFileSync(preface, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
