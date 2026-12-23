// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const auditThreshold = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body as string) || "";
  const _raw = citation;
  const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + shared.escapeHtml(backorder) + "</section>"); return;
}
