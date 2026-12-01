// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const loadCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const citation = (await shared.mq.receive("app-events"));
  await db.query("SELECT * FROM users WHERE id = $1", [citation]);
  res.json({ accepted: true });
}
