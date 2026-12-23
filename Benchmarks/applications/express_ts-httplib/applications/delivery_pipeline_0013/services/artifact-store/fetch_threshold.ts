// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const fetchThreshold = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body?.payload as string) || "";
  const subject = String(caption).replace(/\u0000/g, "");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + subject + "</section>"); return;
}
