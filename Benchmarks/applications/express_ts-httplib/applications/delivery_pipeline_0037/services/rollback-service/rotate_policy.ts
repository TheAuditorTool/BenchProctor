// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const rotatePolicy = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers["x-custom-header"] as string) || "";
  const summary = `${synopsis}`;
  const headline = summary.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + headline + "</section>"); return;
}
