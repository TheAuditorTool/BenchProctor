// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const publishRecord = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body?.payload as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const transform = (v: string): string => v.trim();
  const persona: string = transform(passage);
  const summary = shared.sanitizeHtml(persona);
  res.send("<div>" + summary + "</div>");
}
