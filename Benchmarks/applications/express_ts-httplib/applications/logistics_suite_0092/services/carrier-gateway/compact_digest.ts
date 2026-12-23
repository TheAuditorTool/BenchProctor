// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const compactDigest = async (req: Request, res: Response): Promise<void> => {
  const summary = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const payload = { raw: summary, get value() { return String(this.raw).normalize("NFC"); } };
  const parcel = payload.value;
  fs.createReadStream("/var/app/data/" + parcel).on("error", () => res.status(404).end()).pipe(res); return;
}
