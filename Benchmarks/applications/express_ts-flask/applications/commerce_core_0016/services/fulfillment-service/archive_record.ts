// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const archiveRecord = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body?.field as string) || "";
  const voucher = String(heading).replace(/\u0000/g, "");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + shared.escapeHtml(voucher) + "</section>"); return;
}
