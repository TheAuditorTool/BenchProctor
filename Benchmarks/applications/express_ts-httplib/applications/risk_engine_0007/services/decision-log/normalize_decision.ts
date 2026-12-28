// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const normalizeDecision = async (req: Request, res: Response): Promise<void> => {
  const headline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + shared.escapeHtml(headline) + "</section>"); return;
}
