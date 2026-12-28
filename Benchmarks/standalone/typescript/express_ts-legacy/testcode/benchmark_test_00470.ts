// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const settleInspections = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const heading = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(heading))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", heading);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}
