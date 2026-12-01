// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const publishMembership = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.body?.payload as string) || "";
  const transform = (v: string): string => v.trim();
  const transcript: string = transform(synopsis);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + transcript + "</section>"); return;
}
