// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { escapeIdentifier } from "pg";

export const reconcileWindow = async (req: Request, res: Response): Promise<void> => {
  const tagline = (await shared.mq.receive("app-events"));
  const _raw = tagline;
  const ledger = (_raw && _raw.length > 0) ? _raw : 'default';
  await db.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(ledger)));
  res.json({ accepted: true });
}
