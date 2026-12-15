// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pruneSecret = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body?.payload as string) || "";
  const transform = (v: string): string => v.trim();
  const persona: string = transform(headline);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + persona + "</section>"); return;
}
