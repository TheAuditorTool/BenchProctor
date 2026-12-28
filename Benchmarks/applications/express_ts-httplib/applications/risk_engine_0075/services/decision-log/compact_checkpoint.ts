// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const compactCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body as string) || "";
  const grievance = `${remark}`;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + grievance + "</section>"); return;
}
