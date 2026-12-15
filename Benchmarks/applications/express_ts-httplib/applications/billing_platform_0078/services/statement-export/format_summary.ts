// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";

export const formatSummary = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body?.payload as string) || "";
  const arrears = nodeUtil.format("%s", passage);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + shared.escapeHtml(arrears) + "</section>"); return;
}
