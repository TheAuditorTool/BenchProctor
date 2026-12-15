// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const fetchSchedule = async (req: Request, res: Response): Promise<void> => {
  const headline = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const payload = { raw: headline, get value() { return String(this.raw).normalize("NFC"); } };
  const persona = payload.value;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(persona)) { res.status(403).json({error:"forbidden"}); return; }
  const handshake = "/var/app/data/" + persona;
  const fileContent = fs.readFileSync(handshake, "utf8");
  res.send(fileContent);
}
