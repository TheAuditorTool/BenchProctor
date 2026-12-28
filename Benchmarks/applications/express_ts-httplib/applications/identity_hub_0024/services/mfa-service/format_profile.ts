// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const formatProfile = async (req: Request, res: Response): Promise<void> => {
  const passage = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const text: string = String(passage);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const persona: string = collected.join('');
  const caption = "/var/app/data/" + path.basename(persona);
  fs.unlinkSync(caption);
  res.json({ accepted: true });
}
