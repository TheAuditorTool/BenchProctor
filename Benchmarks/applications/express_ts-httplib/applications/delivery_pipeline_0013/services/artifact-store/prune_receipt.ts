// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pruneReceipt = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body?.payload as string) || "";
  const _raw = caption;
  const subject = (_raw && _raw.length > 0) ? _raw : 'default';
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + String(subject).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"); return;
}
