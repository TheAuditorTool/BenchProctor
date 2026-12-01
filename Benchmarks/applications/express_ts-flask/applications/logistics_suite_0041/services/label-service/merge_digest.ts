// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { escapeIdentifier } from "pg";

export const mergeDigest = async (req: Request, res: Response): Promise<void> => {
  const passage = (await shared.mq.receive("app-events"));
  const parts: string[] = [];
  for (const token of String(passage).split(',')) { parts.push(token); }
  const parcel: string = parts.join(',');
  await db.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(parcel)));
  res.json({ accepted: true });
}
