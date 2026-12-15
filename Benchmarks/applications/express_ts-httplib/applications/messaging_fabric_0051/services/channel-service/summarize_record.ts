// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const summarizeRecord = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.params.id as string) || "";
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + shared.escapeHtml(caption) + "</section>"); return;
}
