// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const compactRecord = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers["x-forwarded-for"] as string) || "";
  const memo = String(tagline).split(/[ \t]+/).join(" ");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + memo + "</section>"); return;
}
