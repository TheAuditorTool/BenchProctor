// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const fetchHeader = async (req: Request, res: Response): Promise<void> => {
  const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const payload = { raw: note, get value() { return String(this.raw).normalize("NFC"); } };
  const footnote = payload.value;
  fs.copyFileSync("/var/app/data/" + footnote, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
