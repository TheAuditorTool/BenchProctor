// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const buildWindow = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.params.id as string) || "";
  const parts: string[] = [];
  for (const token of String(transcript).split(',')) { parts.push(token); }
  const inquiry: string = parts.join(',');
  await db.query("SELECT * FROM users WHERE id = $1", [inquiry]);
  res.json({ accepted: true });
}
