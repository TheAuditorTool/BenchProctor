// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const loadConfig = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.referer as string) || "";
  const remittance = citation != null ? citation : '';
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + remittance + "</section>"); return;
}
