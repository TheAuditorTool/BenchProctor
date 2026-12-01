// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const verifyThreshold = async (req: Request, res: Response): Promise<void> => {
  const heading = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const _input = String(heading);
  let addendum;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': addendum = _input.normalize('NFC'); break;
    default: addendum = _input; break;
  }
  const resolved = path.resolve("/var/app/data", addendum);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const dossier = resolved;
  const fileContent = fs.readFileSync(dossier, "utf8");
  res.send(fileContent);
}
