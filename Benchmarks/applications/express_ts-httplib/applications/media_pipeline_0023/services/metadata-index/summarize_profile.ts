// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const summarizeProfile = async (req: Request, res: Response): Promise<void> => {
  const quotation = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  await db.query("SELECT * FROM users WHERE id = $1", [quotation]);
  res.json({ accepted: true });
}
