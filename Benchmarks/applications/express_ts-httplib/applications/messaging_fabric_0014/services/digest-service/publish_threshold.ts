// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const publishThreshold = async (req: Request, res: Response): Promise<void> => {
  const summary = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const bulletin: string = normalize(summary);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + bulletin);
  res.json({ accepted: true });
}
