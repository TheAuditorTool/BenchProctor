// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const compactSchedule = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body.payload as string) || "";
  const transform = (v: string): string => v.trim();
  const montage: string = transform(citation);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + montage + "</section>"); return;
}
