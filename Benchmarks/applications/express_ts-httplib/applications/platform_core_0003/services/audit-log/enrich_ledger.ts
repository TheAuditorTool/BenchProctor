// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enrichLedger = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers.referer as string) || "";
  const transform = (v: string): string => v.trim();
  const persona: string = transform(excerpt);
  res.send("<div>" + persona + "</div>");
}
