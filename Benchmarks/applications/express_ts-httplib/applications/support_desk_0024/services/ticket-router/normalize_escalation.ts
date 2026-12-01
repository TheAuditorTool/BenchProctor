// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const normalizeEscalation = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers["x-forwarded-for"] as string) || "";
  const _raw = summary;
  const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(grievance))) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + inquiry + "</section>"); return;
}
