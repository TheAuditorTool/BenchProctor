// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const fetchDelivery = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const bulletin: string = normalize(caption);
  if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { res.status(400).json({error:"invalid"}); return; }
  const note = bulletin;
  await db.query("SELECT * FROM users ORDER BY " + note);
  res.json({ accepted: true });
}
