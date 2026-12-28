// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const renderTaxonomy = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers["user-agent"] as string) || "";
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + shared.escapeHtml(synopsis) + "</section>"); return;
}
