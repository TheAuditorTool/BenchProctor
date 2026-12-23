// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const formatApproval = async (req: Request, res: Response): Promise<void> => {
  const heading = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(heading)) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + heading + "</section>"); return;
}
