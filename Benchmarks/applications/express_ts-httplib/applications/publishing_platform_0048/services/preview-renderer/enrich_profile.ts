// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enrichProfile = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers["x-custom-header"] as string) || "";
  const _raw = phrase;
  const addendum = (_raw && _raw.length > 0) ? _raw : 'default';
  const byline = addendum.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + byline + "</section>"); return;
}
