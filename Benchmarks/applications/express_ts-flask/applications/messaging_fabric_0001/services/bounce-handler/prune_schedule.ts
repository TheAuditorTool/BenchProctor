// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pruneSchedule = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.headers.referer as string) || "";
  const bulletin = decodeURIComponent(footnote);
  const paragraph = bulletin.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + paragraph + "</section>"); return;
}
