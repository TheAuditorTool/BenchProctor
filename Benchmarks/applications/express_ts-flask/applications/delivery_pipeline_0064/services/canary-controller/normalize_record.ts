// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";

export const normalizeRecord = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers["x-forwarded-for"] as string) || "";
  const memo = nodeUtil.format("%s", citation);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + shared.escapeHtml(memo) + "</section>"); return;
}
