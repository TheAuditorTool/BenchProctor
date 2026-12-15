// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enrichBatch = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers["x-custom-header"] as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(tagline))) { res.status(400).json({error:"invalid"}); return; }
  const grievance = tagline;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + grievance + "</section>"); return;
}
