// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const publishIndex = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body as string) || "";
  const transform = (v: string): string => v.trim();
  const parcel: string = transform(transcript);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + parcel + "</section>"); return;
}
