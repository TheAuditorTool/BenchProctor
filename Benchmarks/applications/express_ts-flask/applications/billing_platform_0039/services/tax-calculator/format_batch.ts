// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";

export const formatBatch = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const arrears = nodeUtil.format("%s", paragraph);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + arrears + "</section>"); return;
}
