// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const summarizeSnapshot = async (req: Request, res: Response): Promise<void> => {
  const transcript = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const transform = (v: string): string => v.trim();
  const inquiry: string = transform(transcript);
  await db.query("SELECT * FROM users WHERE id = $1", [inquiry]);
  res.json({ accepted: true });
}
