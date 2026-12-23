// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const splitMenus = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const text = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(text))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", text);
  Object.assign(req.session, { data: String(userInput), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
