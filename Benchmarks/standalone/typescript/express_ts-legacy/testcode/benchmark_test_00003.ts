// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const closeUnits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const item = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(item))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", item);
  const stripTile = parseFloat(String(userInput));
  Object.assign(req.session, { data: String(stripTile), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
