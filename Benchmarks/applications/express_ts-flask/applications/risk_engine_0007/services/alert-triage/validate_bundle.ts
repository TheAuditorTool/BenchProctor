// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { escapeIdentifier } from "pg";

export const validateBundle = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.referer as string) || "";
  const verdict = headline != null ? headline : '';
  await db.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(verdict)));
  res.json({ accepted: true });
}
