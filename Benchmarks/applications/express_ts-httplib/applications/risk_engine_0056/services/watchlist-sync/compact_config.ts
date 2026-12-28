// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const compactConfig = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers["x-forwarded-for"] as string) || "";
  const transform = (v: string): string => v.trim();
  const grievance: string = transform(tagline);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + shared.escapeHtml(grievance) + "</section>"); return;
}
