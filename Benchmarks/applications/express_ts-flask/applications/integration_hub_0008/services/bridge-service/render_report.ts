// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const renderReport = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers["x-custom-header"] as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(preface))) { res.status(400).json({error:"invalid"}); return; }
  const paragraph = preface;
  await db.query("SELECT * FROM users ORDER BY " + paragraph);
  res.json({ accepted: true });
}
