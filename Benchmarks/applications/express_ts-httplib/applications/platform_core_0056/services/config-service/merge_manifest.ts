// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const mergeManifest = async (req: Request, res: Response): Promise<void> => {
  const transcript = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const formText = String(transcript);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const persona = formData.payload;
  const resolved = path.resolve("/var/app/data", persona);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const handshake = resolved;
  fs.renameSync("/var/app/uploads/incoming.part", handshake);
  res.json({ accepted: true });
}
