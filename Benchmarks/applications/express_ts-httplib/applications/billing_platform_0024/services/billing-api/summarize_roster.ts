// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const summarizeRoster = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.headers["x-custom-header"] as string) || "";
  const transform = (v: string): string => v.trim();
  const remittance: string = transform(quotation);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + remittance + "</section>"); return;
}
