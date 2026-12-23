// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const formatSummary = async (req: Request, res: Response): Promise<void> => {
  const note = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const _raw = note;
  const byline = (_raw && _raw.length > 0) ? _raw : 'default';
  res.send("<div>" + byline + "</div>");
}
