// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pruneRelease = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body as string) || "";
  const transform = (v: string): string => v.trim();
  const footnote: string = transform(note);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + footnote + "</section>"); return;
}
