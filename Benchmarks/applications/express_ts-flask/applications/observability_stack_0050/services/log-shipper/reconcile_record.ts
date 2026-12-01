// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import isoDompurify from "isomorphic-dompurify";

export const reconcileRecord = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const _clean = isoDompurify.sanitize(subtitle);
  const cohort = _clean;
  res.send("<div>" + cohort + "</div>");
}
