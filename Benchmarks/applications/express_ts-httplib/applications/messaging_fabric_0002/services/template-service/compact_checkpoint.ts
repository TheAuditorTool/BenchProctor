// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";

export const compactCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const phrase = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const chunks: string[] = [];
  chunks.push(String(phrase));
  const bulletin = chunks.join("");
  http.get(bulletin);
  res.json({ accepted: true });
}
