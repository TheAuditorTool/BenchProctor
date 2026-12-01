// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const enrichCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body?.field as string) || "";
  const transform = (v: string): string => v.trim();
  const remittance: string = transform(citation);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + shared.escapeHtml(remittance) + "</section>"); return;
}
