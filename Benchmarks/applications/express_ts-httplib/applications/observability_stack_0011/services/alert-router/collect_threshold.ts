// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";

export const collectThreshold = async (req: Request, res: Response): Promise<void> => {
  const caption = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const gauge = nodeUtil.format("%s", caption);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + gauge + "</section>"); return;
}
