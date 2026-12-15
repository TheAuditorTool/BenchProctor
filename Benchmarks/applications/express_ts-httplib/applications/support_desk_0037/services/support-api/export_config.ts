// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const exportConfig = async (req: Request, res: Response): Promise<void> => {
  const tagline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const payload = { raw: tagline, get value() { return String(this.raw).normalize("NFC"); } };
  const inquiry = payload.value;
  fs.copyFileSync("/var/app/data/" + inquiry, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
