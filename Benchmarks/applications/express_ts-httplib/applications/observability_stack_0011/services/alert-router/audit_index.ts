// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const auditIndex = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers["user-agent"] as string) || "";
  const gauge = nodeUtil.format("%s", caption);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(gauge)) { res.status(400).json({error:"invalid"}); return; }
  const cohort = gauge;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + cohort + "</section>"); return;
}
