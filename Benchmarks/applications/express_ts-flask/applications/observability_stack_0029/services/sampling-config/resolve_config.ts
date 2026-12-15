// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const resolveConfig = async (req: Request, res: Response): Promise<void> => {
  const tagline = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const tokens = String(tagline).split(',').filter((t) => t.length > 0);
  const gauge = tokens.join(' ');
  const _clean = shared.sanitizeHtml(gauge);
  const cohort = _clean;
  res.send("<div>" + cohort + "</div>");
}
