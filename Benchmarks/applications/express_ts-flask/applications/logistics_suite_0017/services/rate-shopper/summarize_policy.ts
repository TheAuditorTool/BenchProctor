// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const summarizePolicy = async (req: Request, res: Response): Promise<void> => {
  const heading = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const _raw = heading;
  const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
  res.send("<div>" + parcel + "</div>");
}
