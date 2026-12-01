// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const fetchDigest = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body.payload as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(snippet);
  const arrears: string = readInput();
  if (!/^(asc|desc|name|created)$/.test(String(arrears))) { res.status(400).json({error:"invalid"}); return; }
  const remittance = arrears;
  await db.query("SELECT * FROM users ORDER BY " + remittance);
  res.json({ accepted: true });
}
