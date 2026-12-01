// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const verifyComment = async (req: Request, res: Response): Promise<void> => {
  const citation = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const _input = String(citation);
  let snippet;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': snippet = _input.normalize('NFC'); break;
    default: snippet = _input; break;
  }
  if (!/^(asc|desc|name|created)$/.test(String(snippet))) { res.status(400).json({error:"invalid"}); return; }
  const caption = snippet;
  fs.writeFileSync("/var/uploads/" + caption, "data");
  res.json({ accepted: true });
}
